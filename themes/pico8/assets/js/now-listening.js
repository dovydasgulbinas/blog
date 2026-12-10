// Now listening: the track I play right now, or played last, from ListenBrainz (docs/adr/0002).
// The server HTML is a plain link; this fills in the track and its cover, dithered to the Palette.
// If the API fails, whatever is shown stays.
const root = document.querySelector("[data-listening]");
if (root) {
  const api = `https://api.listenbrainz.org/1/user/${encodeURIComponent(root.dataset.user)}`;
  const caa = "https://coverartarchive.org";
  const POLL_MS = 60_000;
  const SIZE = 48; // cover pixels; CSS shows it at 2×
  const PALETTE = ["black", "dark-blue", "dark-purple", "dark-green", "brown", "dark-grey", "light-grey", "white",
    "red", "orange", "yellow", "green", "blue", "lavender", "pink", "light-peach"];

  const el = {};
  for (const n of ["label", "eq", "ago", "fallback", "track", "title", "by", "via", "cover", "icon"]) {
    el[n] = root.querySelector(`[data-listening-${n}]`);
  }
  let shown = ""; // key of the track on screen
  let timer;

  const getJSON = async (url) => {
    const res = await fetch(url);
    if (!res.ok) throw new Error(`${url}: ${res.status}`);
    return res.json();
  };

  const ago = (ts) => {
    const s = Math.max(0, Date.now() / 1000 - ts);
    if (s < 90) return "just now";
    if (s < 3600) return `${Math.round(s / 60)} min ago`;
    if (s < 86400) return `${Math.round(s / 3600)} h ago`;
    const d = Math.round(s / 86400);
    return `${d} day${d === 1 ? "" : "s"} ago`;
  };

  // Cover Art Archive candidates, best first: the release ListenBrainz matched, then the one the player sent,
  // then any release in the same group.
  const coverUrls = (m) => {
    const info = m.additional_info || {};
    const map = m.mbid_mapping || {};
    const urls = [];
    if (map.caa_release_mbid) urls.push(`${caa}/release/${map.caa_release_mbid}/front-250`);
    if (info.release_mbid) urls.push(`${caa}/release/${info.release_mbid}/front-250`);
    const group = info.release_group_mbid || map.release_group_mbid;
    if (group) urls.push(`${caa}/release-group/${group}/front-250`);
    return [...new Set(urls)];
  };

  const loadImage = (src) =>
    new Promise((resolve, reject) => {
      const img = new Image();
      img.crossOrigin = "anonymous"; // CAA sends CORS headers, so the canvas stays readable
      img.onload = () => resolve(img);
      img.onerror = reject;
      img.src = src;
    });

  const palette = () => {
    const css = getComputedStyle(document.documentElement);
    return PALETTE.map((name) => {
      const hex = css.getPropertyValue(`--${name}`).trim().slice(1);
      return [0, 2, 4].map((i) => parseInt(hex.slice(i, i + 2), 16));
    });
  };

  // Shrink to SIZE×SIZE and Atkinson-dither to the 16 colours, like partials/func/dither.html does at build time.
  const dither = (img) => {
    const ctx = el.cover.getContext("2d", { willReadFrequently: true });
    ctx.imageSmoothingQuality = "high";
    ctx.drawImage(img, 0, 0, SIZE, SIZE);
    const data = ctx.getImageData(0, 0, SIZE, SIZE);
    const px = Float32Array.from(data.data);
    const pal = palette();
    const spread = [[1, 0], [2, 0], [-1, 1], [0, 1], [1, 1], [0, 2]];
    for (let y = 0; y < SIZE; y++) {
      for (let x = 0; x < SIZE; x++) {
        const i = (y * SIZE + x) * 4;
        let best = pal[0];
        let bestD = Infinity;
        for (const c of pal) {
          const d = 3 * (c[0] - px[i]) ** 2 + 4 * (c[1] - px[i + 1]) ** 2 + 2 * (c[2] - px[i + 2]) ** 2;
          if (d < bestD) [best, bestD] = [c, d];
        }
        const err = [0, 1, 2].map((k) => (px[i + k] - best[k]) / 8);
        for (let k = 0; k < 3; k++) data.data[i + k] = best[k];
        data.data[i + 3] = 255;
        for (const [dx, dy] of spread) {
          const nx = x + dx;
          const ny = y + dy;
          if (nx < 0 || nx >= SIZE || ny >= SIZE) continue;
          const j = (ny * SIZE + nx) * 4;
          for (let k = 0; k < 3; k++) px[j + k] += err[k];
        }
      }
    }
    ctx.putImageData(data, 0, 0);
  };

  const showCover = async (m) => {
    for (const url of coverUrls(m)) {
      try {
        dither(await loadImage(url));
        el.cover.setAttribute("aria-label", `Cover of ${m.release_name || m.track_name}`);
        el.cover.hidden = false;
        el.icon.hidden = true;
        return;
      } catch {
        // no art at this address: try the next
      }
    }
    el.cover.hidden = true;
    el.icon.hidden = false;
  };

  const render = (listen, live) => {
    const m = listen.track_metadata;
    const player = (m.additional_info || {}).media_player;
    root.classList.toggle("is-live", live);
    el.label.textContent = live ? "Now listening" : "Last played";
    el.eq.hidden = !live;
    el.ago.hidden = live;
    if (!live) el.ago.textContent = ago(listen.listened_at);
    el.fallback.hidden = true;
    el.track.hidden = false;

    const key = `${m.artist_name}\n${m.track_name}\n${m.release_name}`;
    if (key === shown) return;
    if (shown) el.track.setAttribute("aria-live", "polite"); // announce changes, not the first fill
    shown = key;
    el.title.textContent = m.track_name;
    el.title.title = m.track_name;
    el.by.textContent = m.release_name ? `${m.artist_name} — ${m.release_name}` : m.artist_name;
    el.via.textContent = player ? `via ${player}` : "";
    el.via.hidden = !player;
    showCover(m);
  };

  const update = async () => {
    try {
      const now = await getJSON(`${api}/playing-now`);
      let listen = now.payload.listens[0];
      let live = true;
      if (!listen) {
        const last = await getJSON(`${api}/listens?count=1`);
        listen = last.payload.listens[0];
        live = false;
      }
      if (listen) render(listen, live);
    } catch {
      // API down or blocked: keep what is shown
    }
  };

  const tick = async () => {
    clearTimeout(timer);
    await update();
    if (!document.hidden) timer = setTimeout(tick, POLL_MS);
  };
  document.addEventListener("visibilitychange", () => (document.hidden ? clearTimeout(timer) : tick()));
  tick();
}
