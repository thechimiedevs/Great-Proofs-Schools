# Great Proof Schools · Holiday Brain Boost

Web app for the Great Proof Schools Holiday Brain Boost: five quick quiz questions a day for
nine days, for Rising Stars (3 – 6) and Shining Stars (7 – 12), plus a portal for school staff.
There are no fixed dates: each child's Day 1 is the day their account is created, and a new day
opens each day after that (`src/programme.ts`). The UI follows **Option B · Bold & bright** from the design canvas.

Built with React, TypeScript, Vite and React Router. All data is sample data for now.

## Run it

```bash
npm install
npm run dev
```

`npm run build` type-checks and builds to `dist/`.

## Deploy

Hosted on Vercel, imported from this GitHub repo: every push to `main` deploys to production and
every other branch gets a preview URL. `vercel.json` sends all paths to `index.html` so routes like
`/home` and `/admin/inbox` work on refresh.

## Screens

| Route | Screen |
| --- | --- |
| `/` | B1 · Welcome |
| `/register` | B7 · Parent registration |
| `/login` | B8 · Child log in (nickname + PIN) |
| `/home` | B2 · Child home & check-in |
| `/days` | B3 · Choose a day |
| `/quiz` | B4 · Quiz question |
| `/locked-in` | B5 · Answers locked in |
| `/results` | B6 · Next-day results |
| `/messages` | B9 · Messages from the school |
| `/certificate` | B10 · Certificate (A4 landscape, print-ready) |
| `/admin` | BA1 · Admin dashboard |
| `/admin/questions` | BA2 · Daily questions |
| `/admin/children` | BA3 · Children & parents |
| `/admin/inbox` | BA4 · Inbox & announcements |

## Structure

- `src/index.css` – design tokens (colours, tints) and shared classes (`.cta`, `.btn`, `.card`, `.dock`, admin shell…)
- `src/components/ui.tsx` – `Phone`, `Title`, `TopBar`, `Cta`, `ProgressRing`, `Avatar`, `Wordmark`
- `src/components/Icons.tsx` – stroke icons
- `src/components/AdminLayout.tsx` – admin sidebar + page header
- `src/assets/` – logo, rabbit illustrations and subject icons (`subjects` maps each subject to its icon and tint)
- `src/screens/kids`, `src/screens/admin` – one file per screen
