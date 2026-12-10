import { expect, test } from "@playwright/test";

const paths = ["/", "/blog/", "/blog/modify-android-phone-to-run-without-a-battery/", "/projects/", "/music/", "/contact-me/", "/resume/"];

for (const path of paths) {
  test(`visual ${path}`, async ({ page }) => {
    // Now listening is live data (docs/adr/0002): block it so the snapshot shows the no-JS state.
    await page.route(/listenbrainz\.org|coverartarchive\.org|archive\.org/, (route) => route.abort());
    await page.goto(path);
    await page.evaluate(() => document.fonts.ready);
    await expect(page).toHaveScreenshot({ fullPage: true, animations: "disabled", maxDiffPixelRatio: 0.01 });
  });
}
