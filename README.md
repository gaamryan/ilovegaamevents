# ilovegaam.com (rebuild)

The "Event Wall" redesign of ilovegaam.com, off Lovable.

- **Stack:** Next.js on Vercel. Data in the shared gaam-sites Supabase project, schema `ilovegaam` (public reads are limited to approved events by row level security).
- **How pages work:** every wall address (`/`, `/events/<slug>`, `/venues/<slug>`, `/series/<slug>`, `/organizers/<slug>`, `/map`, `/my-wall`) is one plain HTML document from `src/app/[[...path]]/route.ts`: real content and JSON-LD for search engines and AI tools first, then `public/wall.js` turns it into the walkable wall. No React runs on these pages.
- **Also:** `/sitemap.xml`, `/robots.txt`, `/llms.txt`.
- **Design source:** claude.ai artifact "ilovegaam Event Wall mockup". `public/wall.css` and `public/wall.js` come from it, adapted to real data and real URLs.
- **Env:** `SUPABASE_ANON_KEY` (public key), `SITE_URL`, `SITE_ENV` (`production` only on the live site; anything else adds noindex).
- **Not yet:** posting an event, the review queue, the weekly digest, the event-scouting importers (they used Lovable AI on the old site).

This branch (`rebuild`) shares no history with `main`, which Lovable still deploys.

## Features (Dec 2026)

- **Post an event** (`+ Post an event`): flyer goes to the public `ilovegaam-uploads/submissions/` bucket folder, the form calls `/api/submit` → `ilovegaam.submit_event()` (rate-limited, saves as `pending`).
- **Review desk** at `/admin`: sign in with a gaam-sites login listed in `ilovegaam.admins`. Approve / reject / skip (keys A, R, S). Approving clears the page cache and, if email is on, tells the submitter. "Add from a link" reads an event page's schema.org data to prefill a new event.
- **Weekly email** at `/email`: double opt-in sign-up, Thursday 9am ET send via Vercel cron (`/api/cron/digest`), one-click unsubscribe.
- No service-role key anywhere: public actions are SECURITY DEFINER functions, admin actions run as the admin's own login (row level security), and server-only functions check `ILG_SERVER_SECRET`. Schema in `supabase/2026-12-21-features.sql`.
- **Paper styles** (admin only, "Paper styles" on the review desk or `/admin?desk=paper`): the whole wall is random (each poster fresh or worn), all fresh, all worn or all battered; any event can be locked to one style. Visitors have no paper control.
- **Staff picks** (`events.featured`): the walk and stack views put a pick in every other spot starting with the second poster, until each has been shown. Soonest first, from 30 days out; admins can number picks (`featured_order`) to put them ahead of that, at `/admin?desk=picks`. On its own date a pick gets two posters. See `placePicks` in `wall.js`.
- **Menu**: a native `<dialog>` in `shell.html`, wired in `wall.js`. Search, views, pins, posting, weekly email, sign in / sign out, and admin links for admins.
- **Pins** follow a signed-in person across devices (`ilovegaam.pins`, own rows only); signed-out pins stay in the browser.
- Schema for these: `supabase/2026-12-22-paper-and-pins.sql`. Run it before deploying the code.

Env: `SUPABASE_ANON_KEY`, `SITE_URL`, `SITE_ENV`, `ILG_SERVER_SECRET`, `CRON_SECRET`, and for email `RESEND_API_KEY` + `EMAIL_FROM` (email stays off until both are set).
