# Now listening calls ListenBrainz and Cover Art Archive from the browser

The Music page shows what I play right now, from my ListenBrainz account (`params.listenbrainzUser`). To be "now", the data must come at view time, so `js/now-listening.js` calls `api.listenbrainz.org` from the browser every 60 s while the tab is visible. It also loads the album cover from `coverartarchive.org` (which redirects to `archive.org`) and dithers it to the Palette on a canvas.

This breaks the rule "no third-party requests from pages", which until now had one exception (the Cloudflare beacon). We accept two more, on `/music/` only. We rejected the other options:

- **Fetch at build time**: no third-party request, but the track only changes on each deploy, so it is never "now".
- **Own proxy**: the site is static on GitHub Pages, so it would need a server we don't have.
- **No cover**: fewer requests, but the user wanted the cover.

Both APIs are run by non-profits (MetaBrainz, Internet Archive), need no key, set no cookies and send CORS headers.

## Consequences

- Visitors to `/music/` send their IP address to MetaBrainz and the Internet Archive.
- With JS off, or if the APIs fail, the widget shows only a link to the ListenBrainz profile.
- Tests must mock both hosts (`tests/specs/music.spec.ts`); visual tests block them, so the snapshot shows the no-JS state.
- Don't add these calls to other pages without a new ADR.
