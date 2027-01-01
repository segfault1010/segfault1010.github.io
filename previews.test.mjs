import { chromium } from "playwright";
import assert from "node:assert/strict";
const browser = await chromium.launch({
  executablePath: process.env.CHROME_BIN,
});
try {
  for (const design of ["orbit", "silicon", "arcade", "studio", "console"]) {
    const page = await browser.newPage({ reducedMotion: "reduce" });
    const errors = [];
    page.on("pageerror", (e) => errors.push(e.message));
    page.on("response", (r) => {
      if (r.status() >= 400) errors.push(r.url());
    });
    await page.goto("http://127.0.0.1:4173/" + design + "/");
    await page.locator(".scene button").waitFor();
    for (const width of [1440, 960, 768, 390, 320]) {
      await page.setViewportSize({
        width,
        height: width === 1440 ? 1530 : 940,
      });
      await page.waitForTimeout(180);
      await page.screenshot({ path: "/tmp/" + design + width + ".png" });
      assert(
        await page.evaluate(
          () => innerWidth >= document.documentElement.scrollWidth,
        ),
        design + width,
      );
      assert.equal(await page.locator(".card").count(), 4);
      assert(
        await page
          .locator(".card")
          .evaluateAll((cards) =>
            cards.every((card) => card.scrollWidth <= card.clientWidth + 1),
          ),
        design + width + " content",
      );
    }
    if (["arcade", "silicon", "orbit"].includes(design)) {
      const canvas = page.locator(".scene canvas");
      const button = page.locator(".scene button");
      assert.equal(await button.getAttribute("aria-label"), "Play animation");
      const still = await canvas.screenshot();
      await button.click();
      await canvas.hover({ position: { x: 25, y: 55 } });
      await page.waitForTimeout(520);
      assert(
        !still.equals(await canvas.screenshot()),
        design + " scene should move",
      );
      await button.click();
      await page.waitForTimeout(220);
      const stopped = await canvas.screenshot();
      await page.waitForTimeout(250);
      assert(
        stopped.equals(await canvas.screenshot()),
        design + " scene should stop",
      );
      const fallback = await browser.newPage({ javaScriptEnabled: false });
      const poster = fallback.waitForResponse((r) =>
        r.url().endsWith("/" + design + ".webp"),
      );
      await fallback.goto("http://127.0.0.1:4173/" + design + "/");
      assert((await poster).ok());
      assert(await fallback.locator(".scene.poster").isVisible());
      await fallback.close();
    }
    await page.getByRole("link", { name: "Work", exact: true }).click();
    await page.waitForURL("**/" + design + "/#work");
    await page.locator(".card.civiclens").click();
    await page.waitForURL("**/projects/civiclens/");
    await page.goBack();
    assert.deepEqual(errors, []);
    console.log(design + " passed");
    await page.close();
  }
} finally {
  await browser.close();
}
