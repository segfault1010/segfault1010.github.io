import { chromium } from "playwright";
import assert from "node:assert/strict";
const browser = await chromium.launch({
  executablePath: process.env.CHROME_BIN,
});
try {
  const page = await browser.newPage({ reducedMotion: "reduce" });
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text());
  });
  page.on("response", (r) => {
    if (r.status() >= 400) errors.push(r.url());
  });
  const mode = () =>
    page.evaluate(() => getComputedStyle(document.body).colorScheme);
  const fits = async () =>
    assert(
      await page.evaluate(
        () => innerWidth >= document.documentElement.scrollWidth,
      ),
    );
  const toggle = page.getByRole("button", {
    name: "Toggle light and dark theme",
  });
  await page.goto("http://127.0.0.1:4173/");
  await page.locator(".scene button").waitFor();
  for (const theme of ["dark", "light"]) {
    assert.equal(await mode(), theme);
    for (const width of [2560, 1920, 1440, 1024, 768, 590, 390, 320]) {
      await page.setViewportSize({
        width,
        height: width >= 1440 ? 1200 : 1000,
      });
      await page.waitForTimeout(180);
      await fits();
      await page.screenshot({ path: "/tmp/shell" + theme + width + ".png" });
    }
    if (theme === "dark") {
      await toggle.click();
      await page.reload();
      await page.locator(".scene button").waitFor();
    }
  }
  const cmd = page.getByRole("textbox");
  async function type(text) {
    await cmd.fill(text);
    await cmd.press("Enter");
  }
  await type("help");
  assert.match(await page.getByRole("status").innerText(), /projects/);
  await type("theme");
  assert.equal(await mode(), "dark");
  await type("whoami");
  assert.match(await page.getByRole("status").innerText(), /IIITDM/);
  await type("clear");
  assert.equal(await page.getByRole("status").count(), 0);
  await page.getByRole("button", { name: "contact", exact: true }).click();
  await fits();
  await page.getByRole("button", { name: "projects", exact: true }).click();
  assert.equal(await page.locator(".response a").count(), 4);
  await page.locator(".response a").first().click();
  for (const slug of ["repomind", "auctionhub", "pagepilot", "civiclens"]) {
    await page.waitForURL("**/projects/" + slug + "/");
    await fits();
    assert.equal(await mode(), "dark");
    await toggle.click();
    assert.equal(await mode(), "light");
    await toggle.click();
    if (slug !== "civiclens") await page.locator(".next").click();
  }
  await page.getByText("Selected work").click();
  await page.waitForURL("**/#work");
  assert.deepEqual(errors, []);
  console.log(
    "Shell themes, responsive layouts, terminal commands and case studies passed",
  );
} finally {
  await browser.close();
}
