# ilovegaam.com (rebuild)

The "Event Wall" redesign of ilovegaam.com, off Lovable.

- **Stack:** Next.js on Vercel. Data in the shared gaam-sites Supabase project, schema `ilovegaam` (public reads are limited to approved events by row level security).
- **How pages work:** every wall address (`/`, `/events/<slug>`, `/venues/<slug>`, `/series/<slug>`, `/organizers/<slug>`, `/map`, `/my-wall`) is one plain HTML document from `src/app/[[...path]]/route.ts`: real content and JSON-LD for search engines and AI tools first, then `public/wall.js` turns it into the walkable wall. No React runs on these pages.
- **Also:** `/sitemap.xml`, `/robots.txt`, `/llms.txt`.
- **Design source:** claude.ai artifact "ilovegaam Event Wall mockup". `public/wall.css` and `public/wall.js` come from it, adapted to real data and real URLs.
- **Env:** `SUPABASE_ANON_KEY` (public key), `SITE_URL`, `SITE_ENV` (`production` only on the live site; anything else adds noindex).
- **Not yet:** posting an event, the review queue, the weekly digest, the event-scouting importers (they used Lovable AI on the old site).

This branch (`rebuild`) shares no history with `main`, which Lovable still deploys.
