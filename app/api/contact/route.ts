import { appendFile } from "node:fs/promises";
import { createClient } from "@supabase/supabase-js";
export async function POST(request: Request) {
  const fail = (status: number) => Response.json({ ok: false }, { status });
  if (!request.headers.get("content-type")?.startsWith("application/json"))
    return fail(415);
  const raw = await request.text();
  if (raw.length > 16000) return fail(413);
  let data;
  try {
    data = JSON.parse(raw);
  } catch {
    return fail(400);
  }
  const field = (k: string) =>
    typeof data?.[k] === "string" ? data[k].trim() : "";
  const name = field("name"),
    email = field("email"),
    phone = field("phone"),
    message = field("message");
  if (
    name.length < 2 ||
    name.length > 80 ||
    email.length > 254 ||
    !/^\S+@[^\s@]+\.[^\s@]+$/.test(email) ||
    email.split("@").length !== 2 ||
    !/^\+?[0-9]{7,15}$/.test(phone) ||
    message.length < 5 ||
    message.length > 2000
  )
    return fail(422);
  const row = { name, email, phone, message };
  const { SUPABASE_URL: url, SUPABASE_PUBLISHABLE_KEY: key, ENQUIRY_TOKEN: token } = process.env;
  try {
    if (url && key && token) {
      const { error } = await createClient(url, key, {
        auth: { persistSession: false },
        global: { headers: { "x-enquiry-token": token } },
      })
        .from("enquiries")
        .insert(row);
      if (error) return fail(503);
    } else if (process.env.LOCAL_INBOX === "1" && !process.env.VERCEL) {
      await appendFile(
        ".inbox.jsonl",
        JSON.stringify({ ...row, created_at: new Date() }) + "\n",
        { mode: 0o600 },
      );
    } else return fail(503);
    return Response.json({ ok: true }, { status: 201 });
  } catch {
    return fail(503);
  }
}
