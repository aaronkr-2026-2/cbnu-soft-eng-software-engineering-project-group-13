# AI_LOG.md

---

### [Added Note Taking Feature] — [30 September, 2026]

- _Tool(s) used:_ Gemini
- _What I asked for:_ Guidance and code to persist note data in `localStorage`.
- _What I kept as-is:_ The core logic for saving, retrieving, and updating notes in `localStorage`.
- _What I changed or rejected, and why:_ Removed the AI given styling to match my project's UI design, and removed extra features like image attachments that were outside the scope of my feature.
- _Something the AI got wrong that I had to catch:_ It didn't handle null checks when `localStorage` is empty on first load, which threw a runtime error during initialization.

### [Made Note App Responsive] — [8 October, 2026]

- _Tool(s) used:_ Gemini
- _What I asked for:_ Assistance and CSS/Tailwind layout tweaks to make the note application fully responsive across desktop, tablet, and mobile screen sizes.
- _What I kept as-is:_ The responsive grid and flexbox layout structure for adapting the sidebar, note list, and editor components.
- _What I changed or rejected, and why:_ Custom-tuned padding, breakpoint thresholds, and mobile navigation toggles to seamlessly match the existing UI design.
- _Something the AI got wrong that I had to catch:_ It caused layout overflow on smaller viewports due to fixed widths on the note editor container, requiring min-width and flex-shrink adjustments.

### [Built Pomodoro Timer & Ambient Sound Controls] — [03 December, 2026]

- _Tool(s) used:_ Gemini
- _What I asked for:_ React/DaisyUI component structure for Focus, Short Break, and Long Break modes plus ambient audio toggles.
- _What I kept as-is:_ Mode labels, progress ring calculation, settings modal form, and 5-track ambient sound selector layout.
- _What I changed or rejected, and why:_ Rejected wiring the skip button directly to `handleTimerEnd()` and using a `btn-wide` flex row; replaced them with a 3-mode cycle (`work` → `shortBreak` → `longBreak`) and a 3-column CSS Grid so `START` stays centered.
- _Something the AI got wrong that I had to catch:_ Initial skip logic only toggled between Focus and Short Break instead of advancing through Long Break, and button widths made the primary action look off-center.

### [Added Schedule & Firebase Auth Cloud Sync] — [10 December, 2026]

- _Tool(s) used:_ Gemini
- _What I asked for:_ Express/MongoDB backend routes, Mongoose schemas, and Firebase ID token verification for user-scoped notes and schedules.
- _What I kept as-is:_ Bearer-token `Authorization` header flow, user-scoped `userId` queries on `pomodoro_notetaker`, and service-layer API calls.
- _What I changed or rejected, and why:_ Kept route files free of duplicate per-file `cors()` calls and centralized CORS configuration in `server.js` using `CLIENT_URL`.
- _Something the AI got wrong that I had to catch:_ Needed explicit `OPTIONS` preflight/header handling and exact origin matching (no trailing slash) so browser requests from Netlify weren't blocked.

### [Deployed Backend to Render & Fixed Port Binding] — [10 December, 2026]

- _Tool(s) used:_ Gemini
- _What I asked for:_ Deployment setup and debugging for hosting the Node/Express API on Render connected to MongoDB Atlas and Netlify.
- _What I kept as-is:_ `npm start` entry flow, `/api/health` endpoint, and `MONGO_URI` / `CLIENT_URL` environment variable structure.
- _What I changed or rejected, and why:_ Removed the literal `process.env.PORT || 5000` string from Render's `PORT` environment variable and fixed template-literal logging in `server.js`.
- _Something the AI got wrong that I had to catch:_ Earlier guidance didn't immediately flag that a non-numeric `PORT` env var value was blocking Render's port scan until the env var screenshot was inspected.

### [Created Project Presentation Deck] — [10 December, 2026]

- _Tool(s) used:_ Gemini
- _What I asked for:_ Slide deck structure following the 7-topic course rubric, split demo slides, live/GitHub links, and a closing Thank You slide.
- _What I kept as-is:_ Split feature screenshots for Timer, Notes, and Scheduler, plus student metadata (`Nabiur Siddique`, `2026232015`).
- _What I changed or rejected, and why:_ Replaced unclear roadmap items with Focus Analytics Chart, Task-to-Timer Linking, and Note Categories & Color Tags, and verified test claims against actual repo files.
- _Something the AI got wrong that I had to catch:_ Needed to make sure slide claims (such as unit test counts) are verified against real files in the repository rather than assumed.
