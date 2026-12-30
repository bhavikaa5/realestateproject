import { createApp } from "./app.js";

const port = Number(process.env.PORT || 4000);
const app = createApp({ writeToken: process.env.TASK_WRITE_TOKEN });
app.listen(port, "127.0.0.1", () => {
  console.log("Task API listening at http://127.0.0.1:" + port + "/tasks");
});
