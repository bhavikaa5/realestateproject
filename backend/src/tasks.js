export function positiveInteger(value) {
  if (typeof value !== "string" || !/^[1-9]\d*$/.test(value)) return null;
  const number = Number(value);
  return Number.isSafeInteger(number) ? number : null;
}

export function validateTask(body) {
  if (!body || Array.isArray(body) || typeof body !== "object")
    return "Send a JSON object.";
  const limits = { title: 150, description: 2000 };
  for (const [field, max] of Object.entries(limits)) {
    const value = body[field];
    if (typeof value !== "string" || !value.trim() || value.trim().length > max)
      return field + " must contain 1 to " + max + " characters.";
  }
  if (body.completed !== undefined && typeof body.completed !== "boolean")
    return "completed must be a boolean.";
  if (
    Object.keys(body).some(
      (k) => !["title", "description", "completed"].includes(k),
    )
  )
    return "Only title, description and completed are accepted.";
}

export function listTasks(tasks, query) {
  const { completed, sort = "id", order = "asc" } = query;
  const page = positiveInteger(query.page ?? "1");
  const limit = positiveInteger(query.limit ?? "20");
  const paginate = query.page !== undefined || query.limit !== undefined;

  if (
    Object.keys(query).some(
      (k) => !["page", "limit", "completed", "sort", "order"].includes(k),
    )
  )
    return { error: "Unknown query parameter." };
  if (!page || !limit || limit > 100 || !Number.isSafeInteger(page * limit))
    return { error: "Use a positive page and a limit from 1 to 100." };
  if (completed !== undefined && !["true", "false"].includes(completed))
    return { error: "completed must be true or false." };
  if (
    !["id", "title", "createdAt"].includes(sort) ||
    !["asc", "desc"].includes(order)
  )
    return { error: "Use sort=id, title or createdAt and order=asc or desc." };

  // Sort a fresh array so one request cannot change the next request's order.
  const rows = Array.from(tasks.values()).filter(
    (task) =>
      completed === undefined || task.completed === (completed === "true"),
  );
  if (sort !== "id") {
    rows.sort(
      (a, b) =>
        a[sort].localeCompare(b[sort], "en", { sensitivity: "base" }) ||
        a.id - b.id,
    );
  }
  if (order === "desc") rows.reverse();
  const start = (page - 1) * limit;
  return {
    total: rows.length,
    rows: paginate ? rows.slice(start, start + limit) : rows,
  };
}
