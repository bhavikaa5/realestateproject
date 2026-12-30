import { chromium } from "playwright-core";
import assert from "node:assert/strict";
import { readFile, mkdir } from "node:fs/promises";
const browser = await chromium.launch({
  executablePath: process.env.CHROME_PATH || "/usr/bin/chromium",
  args: ["--no-sandbox"],
});
try {
  await mkdir("screens", { recursive: true });
  for (const width of [375, 768, 1024, 1440]) {
    const p = await browser.newPage({
      viewport: { width, height: 960 },
      reducedMotion: "reduce",
    });
    const errors = [];
    p.on("pageerror", (e) => errors.push(e.message));
    p.on("console", (m) => {
      if (m.type() === "error") errors.push(m.text());
    });
    await p.goto("http://127.0.0.1:3030", { waitUntil: "networkidle" });
    assert(
      await p.evaluate(
        () =>
          document.documentElement.scrollWidth <= innerWidth &&
          Array.from(document.links)
            .filter((a) => a.hash && a.origin === location.origin)
            .every((a) => document.getElementById(a.hash.slice(1))) &&
          document.images[0].naturalWidth > 0,
      ),
    );
    await p.evaluate(async () =>
      Promise.all(
        Array.from(document.images).map((i) => {
          i.loading = "eager";
          return i.decode();
        }),
      ),
    );
    await p.screenshot({ path: "screens/" + width + ".png", fullPage: true });
    await p.locator(".partner button").click();
    assert(await p.locator("dialog").isVisible());
    await p.keyboard.press("Escape");
    await p.locator("summary").first().click();
    assert(
      await p
        .locator("details")
        .first()
        .evaluate((d) => d.open),
    );
    await p.locator("header a").last().click();
    assert(p.url().endsWith("#contact"));
    await p.locator("#contact button").click();
    assert(
      await p.locator("#contact form").evaluate((f) => !f.checkValidity()),
    );
    const name = "Local QA " + width + " " + Date.now();
    for (const [key, val] of Object.entries({
      name,
      email: "qa@example.org",
      phone: "1234567890",
      message: "Test submission",
    }))
      await p.locator('[name="' + key + '"]').fill(val);
    await p.locator("#contact button").click();
    await p.getByText(/has been saved/).waitFor({ timeout: 4000 });
    assert((await readFile(".inbox.jsonl", "utf8")).includes(name));
    assert.deepEqual(errors, []);
    assert.equal(
      (
        await p.request.post("http://127.0.0.1:3030/api/contact", { data: {} })
      ).status(),
      422,
    );
    console.log(width, "passed");
    await p.close();
  }
} finally {
  await browser.close();
}
