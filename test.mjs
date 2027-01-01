import { chromium } from "playwright";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
const browser = await chromium.launch({
  executablePath: process.env.CHROME_BIN,
});
try {
  for (const width of [1440, 390, 768, 320]) {
    const phone = width < 768;
    const page = await browser.newPage({
      viewport: { width, height: phone ? 844 : 1000 },
      hasTouch: phone,
      reducedMotion: phone ? "reduce" : "no-preference",
    });
    const errors = [];
    page.on("pageerror", (e) => errors.push(e.message));
    page.on("response", (r) => {
      if (r.status() >= 400) errors.push(r.url());
    });
    await page.goto("http://127.0.0.1:4173/");
    await page.locator(".scene button").waitFor();
    await page.waitForTimeout(850);
    await page.screenshot({ path: "/tmp/dr" + width + ".png" });
    const fits = async () =>
      assert(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
      );
    await fits();
    assert.match(await page.title(), /Computer Science Student/);
    assert.equal(
      await page.locator(".role").innerText(),
      "Dual Degree B.Tech + M.Tech in Computer Science and Engineering, IIITDM Kancheepuram",
    );
    assert.doesNotMatch(
      await page.locator("body").innerText(),
      /software engineer\b/i,
    );
    for (const [brand, url] of [
      ["GitHub", "https://github.com/segfault1010"],
      ["LinkedIn", "https://www.linkedin.com/in/dharmendra-r-7319b2256/"],
    ]) {
      const profile = page.locator("header").getByRole("link", { name: brand });
      assert.equal(await profile.getAttribute("href"), url);
      assert(await profile.locator("svg").isVisible());
      assert((await profile.boundingBox()).y < 75);
    }
    const control = page.locator(".scene button");
    assert.equal(
      await control.getAttribute("aria-label"),
      phone ? "Play animation" : "Pause animation",
    );
    if (width === 1440 || width === 390) {
      const scene = page.locator("canvas");
      const first = await scene.screenshot();
      await scene.hover({ position: { x: 45, y: 50 } });
      await page.waitForTimeout(550);
      assert.equal(first.equals(await scene.screenshot()), phone);
    }
    if (phone) await control.tap();
    else await control.press("Enter");
    assert.equal(
      await control.getAttribute("aria-label"),
      phone ? "Pause animation" : "Play animation",
    );
    const download = page.waitForEvent("download");
    await page.getByText("Resume", { exact: true }).click();
    assert(
      readFileSync(await (await download).path()).equals(
        readFileSync("public/resume.pdf"),
      ),
    );
    await page.getByText("View work").click();
    await page.waitForTimeout(700);
    await page.screenshot({ path: "/tmp/cards" + width + ".png" });
    assert.deepEqual(await page.locator(".card h3").allTextContents(), [
      "RepoMind",
      "AuctionHub",
      "PagePilot",
      "CivicLens Bengaluru",
    ]);
    for (const slug of ["repomind", "auctionhub", "pagepilot", "civiclens"]) {
      const link = page.locator(".card." + slug);
      if (phone) await link.tap();
      else await link.press("Enter");
      await page.waitForURL("**/projects/" + slug + "/");
      await page.reload();
      await fits();
      assert.equal(
        await page
          .locator("h1")
          .innerText()
          .then((x) => x.toLowerCase()),
        slug === "civiclens" ? "civiclens bengaluru." : slug + ".",
      );
      assert.match(
        await page.getByText("Live demo").getAttribute("href"),
        /^https:/,
      );
      assert.equal(await page.locator(".metric").count(), 2);
      assert.equal(
        await page.locator(".next").getAttribute("href"),
        "/projects/" +
          {
            repomind: "auctionhub",
            auctionhub: "pagepilot",
            pagepilot: "civiclens",
            civiclens: "repomind",
          }[slug] +
          "/",
      );
      await page.getByText("Selected work").click();
      await page.waitForURL("**/#work");
    }
    assert.deepEqual(errors, []);
    console.log(width, "passed");
    await page.close();
  }
  const fallback = await browser.newPage({ javaScriptEnabled: false });
  const poster = fallback.waitForResponse((r) =>
    r.url().endsWith("computer.webp"),
  );
  await fallback.goto("http://127.0.0.1:4173/");
  assert((await poster).ok());
  assert(await fallback.locator(".scene.poster").isVisible());
  await fallback.close();
  console.log("Static fallback passed");
} finally {
  await browser.close();
}
