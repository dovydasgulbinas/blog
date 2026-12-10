import { expect, type Page, test } from "@playwright/test";

// Never call ListenBrainz or Cover Art Archive for real; tests that need them add their own mocks (later routes win).
test.beforeEach(async ({ page }) => {
  await page.route(/listenbrainz\.org|coverartarchive\.org|archive\.org/, (route) => route.abort());
});

test("music player plays and pauses the track", async ({ page }) => {
  await page.goto("/music/");
  const play = page.getByRole("button", { name: "Play Post-War Bliss" });
  await expect(play).toBeVisible();
  const audio = page.locator("audio");
  await expect(audio).toHaveAttribute("src", /\.ogg$/);

  await page.evaluate(() => {
    // Headless browsers may refuse to decode audio; stub play/pause to test the skin only.
    const a = document.querySelector("audio")!;
    let paused = true;
    Object.defineProperty(a, "paused", { get: () => paused });
    a.play = async () => { paused = false; a.dispatchEvent(new Event("play")); };
    a.pause = () => { paused = true; a.dispatchEvent(new Event("pause")); };
  });
  await play.click();
  await expect(page.getByRole("button", { name: "Pause Post-War Bliss" })).toBeVisible();
  await expect(page.locator("[data-player]")).toHaveClass(/is-playing/);
  await expect(page.getByRole("slider", { name: "Playback position" })).toBeVisible();
});

test("track download link points at the audio file", async ({ request, page }) => {
  await page.goto("/music/post-war-bliss/");
  const href = await page.getByRole("link", { name: /Download \.ogg/ }).getAttribute("href");
  const res = await request.head(href!);
  expect(res.ok()).toBeTruthy();
});

// Now listening (docs/adr/0002): mock ListenBrainz and Cover Art Archive, never call them from tests.
const track = (name: string, extra: object = {}) => ({
  track_metadata: {
    artist_name: "Knife Party",
    release_name: "Abandon Ship",
    track_name: name,
    additional_info: { media_player: "Jellyfin", release_mbid: "f5a6f8a3-fb06-4bea-b14d-98760a79e635" },
  },
  ...extra,
});
const mockListenBrainz = async (page: Page, playing: object[], last: object[] = []) => {
  await page.route("https://api.listenbrainz.org/**", (route) => {
    const listens = route.request().url().includes("/playing-now") ? playing : last;
    return route.fulfill({ json: { payload: { count: listens.length, listens } } });
  });
  await page.route("https://coverartarchive.org/**", (route) =>
    route.fulfill({ path: "../themes/pico8/assets/img/portrait/ember.png", headers: { "Access-Control-Allow-Origin": "*" } }),
  );
};

test("now listening shows the live track with a dithered cover", async ({ page }) => {
  await mockListenBrainz(page, [track("Boss Mode", { playing_now: true })]);
  await page.goto("/music/");
  const box = page.getByRole("region", { name: "Now listening" });
  await expect(box).toHaveClass(/is-live/);
  await expect(box.getByText("Boss Mode")).toBeVisible();
  await expect(box.getByText("Knife Party — Abandon Ship")).toBeVisible();
  await expect(box.getByText("via Jellyfin")).toBeVisible();
  await expect(box.getByRole("img", { name: "Cover of Abandon Ship" })).toBeVisible();
});

test("now listening falls back to the last played track", async ({ page }) => {
  await mockListenBrainz(page, [], [track("Resistance", { listened_at: Math.floor(Date.now() / 1000) - 240 })]);
  await page.goto("/music/");
  const box = page.getByRole("region", { name: "Last played" });
  await expect(box).not.toHaveClass(/is-live/);
  await expect(box.getByText("Resistance")).toBeVisible();
  await expect(box.getByText("4 min ago")).toBeVisible();
});

test("now listening keeps the profile link when the API fails", async ({ page }) => {
  await page.route("https://api.listenbrainz.org/**", (route) => route.abort());
  await page.goto("/music/");
  const box = page.getByRole("region", { name: "On my headphones" });
  await expect(box.getByText("Every track I play is logged in public.")).toBeVisible();
  await expect(box.getByRole("link", { name: "ListenBrainz ▶" })).toHaveAttribute("href", "https://listenbrainz.org/user/ravenravenraven/");
});
