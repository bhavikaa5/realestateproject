import test from "node:test";
import assert from "node:assert/strict";
import { once } from "node:events";
import { createApp } from "../src/app.js";

async function client(t, options) {
  const server = createApp(options).listen(0, "127.0.0.1");
  await once(server, "listening");
  t.after(() => new Promise((resolve) => server.close(resolve)));
  return (method, path = "", body, headers = {}) =>
    fetch("http://127.0.0.1:" + server.address().port + "/tasks" + path, {
      method,
      headers: { "content-type": "application/json", ...headers },
      body: typeof body === "string" ? body : JSON.stringify(body),
    });
}
const task = { title: "  Review  ", description: "Check layout" };
test("create, fetch, replace, delete and avoid reusing IDs", async (t) => {
  const api = await client(t);
  assert.deepEqual(await (await api("GET")).json(), []);
  const r = await api("POST", "", task);
  assert.equal(r.status, 201);
  assert.equal(r.headers.get("location"), "/tasks/1");
  const first = await r.json();
  assert.equal(first.title, "Review");
  assert.equal(first.completed, false);
  assert.deepEqual(await (await api("GET", "/1")).json(), first);
  const change = {
    title: "Publish",
    description: "Check live page",
    completed: true,
  };
  assert.deepEqual(await (await api("PUT", "/1", change)).json(), {
    ...first,
    ...change,
  });
  assert.equal((await api("DELETE", "/1")).status, 204);
  for (const method of ["GET", "PUT", "DELETE"])
    assert.equal((await api(method, "/1")).status, 404);
  assert.equal((await (await api("POST", "", task)).json()).id, 2);
});
test("invalid fields and PUT failures never mutate storage", async (t) => {
  const api = await client(t);
  await api("POST", "", task);
  for (const body of [
    {},
    [],
    { title: "a" },
    { ...task, description: " " },
    { ...task, title: 1 },
    { ...task, title: "a".repeat(151) },
    { ...task, completed: "true" },
    { ...task, id: 42 },
  ]) {
    assert.equal((await api("POST", "", body)).status, 400);
    assert.equal((await api("PUT", "/1", body)).status, 400);
  }
  const rows = await (await api("GET")).json();
  assert.equal(rows.length, 1);
  assert.equal(rows[0].title, "Review");
});
test("invalid IDs and query parameters", async (t) => {
  const api = await client(t);
  for (const path of [
    "/0",
    "/2abc",
    "/-1",
    "/99999999999999999999",
    "?page=0",
    "?limit=101",
    "?order=no",
    "?completed=1",
    "?sort=x",
    "?limit=1&limit=2",
    "?unknown=x",
  ])
    assert.equal((await api("GET", path)).status, 400, path);
});
test("filter and sort before pagination, preserving original order", async (t) => {
  const api = await client(t);
  for (const title of ["Zulu", "Alpha", "Beta", "Gamma"])
    await api("POST", "", { ...task, title, completed: title !== "Alpha" });
  const r = await api(
    "GET",
    "?completed=true&sort=title&order=desc&page=2&limit=1",
  );
  assert.equal(r.headers.get("x-total-count"), "3");
  assert.deepEqual(
    (await r.json()).map((x) => x.title),
    ["Gamma"],
  );
  assert.deepEqual(
    (await (await api("GET")).json()).map((x) => x.id),
    [1, 2, 3, 4],
  );
  assert.deepEqual(await (await api("GET", "?page=8&limit=1")).json(), []);
});
test("malformed, oversized and non-JSON requests", async (t) => {
  const api = await client(t);
  assert.equal((await api("POST", "", "{")).status, 400);
  assert.equal(
    (await api("POST", "", { ...task, title: "a".repeat(35000) })).status,
    413,
  );
  assert.equal(
    (await api("POST", "", task, { "content-type": "text/plain" })).status,
    415,
  );
});
test("write token protects mutations and leaves reads open", async (t) => {
  const api = await client(t, { writeToken: "example" });
  const headers = { authorization: "Bearer example" };
  for (const method of ["POST", "PUT", "DELETE"])
    assert.equal(
      (await api(method, method === "POST" ? "" : "/1", task)).status,
      401,
    );
  assert.equal(
    (await api("POST", "", task, { authorization: "Bearer wrong" })).status,
    401,
  );
  assert.equal((await api("POST", "", task, headers)).status, 201);
  assert.equal((await api("GET", "/1")).status, 200);
  assert.equal((await api("PUT", "/1", task, headers)).status, 200);
  assert.equal((await api("DELETE", "/1", undefined, headers)).status, 204);
});
test("unexpected errors return generic JSON", async (t) => {
  const api = await client(t, {
    tasks: {
      values() {
        throw new Error("private detail");
      },
    },
  });
  const r = await api("GET");
  assert.equal(r.status, 500);
  assert.deepEqual(await r.json(), { error: "Internal server error." });
});
