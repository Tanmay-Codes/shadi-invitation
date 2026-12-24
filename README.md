# Wedding Invitation (React + shadcn/ui + GSAP)

## Run
    npm install
    npm run dev        # http://localhost:5173  (open on your phone via the Network URL)
    npm run build      # static site in /dist — host on Netlify, Vercel, GitHub Pages…

## Edit your content
Everything lives in **details.json** (root folder): names, Hindi/English text, inviters, events
(dates, times, venues, dress code), RSVP WhatsApp number / email, theme colours. Add or remove
events by editing the `events` array — the page and calendar links update automatically.

## Notes
- UI primitives in `src/components/ui` follow shadcn/ui (new-york) and use its CSS-variable theme.
  Add more with `npx shadcn@latest add <component>` (components.json is already set up).
- Calendar: each event has an "Add to Calendar" (Google Calendar) button + one .ics file for all events.
- RSVP: replies are sent via WhatsApp / email prefilled message (no server needed).

## Tuning the motion
- Window opening length: `Hero.jsx` -> `innerHeight * 1.3` (bigger = slower, more scrolling to open).
- Card deck pace: `Events.jsx` -> `D * innerHeight * 0.65`.
- Each function's entrance style: `ENTER` table at the top of `Events.jsx` (keyed by the event `id` in details.json).
