import express from "express";
import { listTasks, positiveInteger, validateTask } from "./tasks.js";

export function createApp({ writeToken = "", tasks = new Map() } = {}) {
  const app = express();
  let nextId = 1;
  app.disable("x-powered-by");
  app.set("etag", false);
  app.use((req, res, next) => {
    res.set("Cache-Control", "no-store");
    next();
  });

  function authorize(req, res, next) {
    if (!writeToken || req.get("authorization") === "Bearer " + writeToken)
      return next();
    res
      .set("WWW-Authenticate", "Bearer")
      .status(401)
      .json({ error: "Valid write token required." });
  }

  function findTask(req, res, next) {
    const id = positiveInteger(req.params.id);
    if (!id) return res.status(400).json({ error: "Invalid task ID." });
    const task = tasks.get(id);
    if (!task) return res.status(404).json({ error: "Task not found." });
    res.locals.task = task;
    next();
  }

  const parseTask = [
    (req, res, next) =>
      req.is("application/json")
        ? next()
        : res.status(415).json({ error: "Use application/json." }),
    express.json({ limit: "32kb" }),
    (req, res, next) => {
      const error = validateTask(req.body);
      if (error) return res.status(400).json({ error });
      const { title, description, completed = false } = req.body;
      res.locals.fields = {
        title: title.trim(),
        description: description.trim(),
        completed,
      };
      next();
    },
  ];

  app.get("/tasks", (req, res) => {
    const result = listTasks(tasks, req.query);
    if (result.error) return res.status(400).json({ error: result.error });
    res.set("X-Total-Count", String(result.total)).json(result.rows);
  });

  app.get("/tasks/:id", findTask, (req, res) => res.json(res.locals.task));

  app.post("/tasks", authorize, parseTask, (req, res) => {
    const task = {
      id: nextId++,
      ...res.locals.fields,
      createdAt: new Date().toISOString(),
    };
    tasks.set(task.id, task);
    res
      .location("/tasks/" + task.id)
      .status(201)
      .json(task);
  });

  app.put("/tasks/:id", authorize, findTask, parseTask, (req, res) => {
    const task = { ...res.locals.task, ...res.locals.fields };
    tasks.set(task.id, task);
    res.json(task);
  });

  app.delete("/tasks/:id", authorize, findTask, (req, res) => {
    tasks.delete(res.locals.task.id);
    res.status(204).end();
  });

  app.use((req, res) => res.status(404).json({ error: "Route not found." }));
  app.use((err, req, res, next) => {
    if (res.headersSent) return next(err);
    const messages = {
      400: "Invalid request.",
      413: "Request body too large.",
      415: "Unsupported encoding.",
    };
    if (Object.hasOwn(messages, err.status))
      return res.status(err.status).json({ error: messages[err.status] });
    res.status(500).json({ error: "Internal server error." });
  });
  return app;
}
