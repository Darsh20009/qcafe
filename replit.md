# QCAFE / Qirox System Demo

A full-stack café management platform rebranded from CLUNY-CAFE as **QCAFE** (customer portal) and **QIROX SYSTEM** (staff/employee portal).

## Architecture

- **Frontend**: React 18 + TypeScript + Vite (served via Express middleware)
- **Backend**: Express + TypeScript (`server/index.ts`)
- **Database**: MongoDB Atlas (via Mongoose)
- **State**: React Query + Zustand (cart store)
- **i18n**: i18next v25 + react-i18next v16 (Arabic/English)
- **Styles**: Tailwind CSS + Radix UI components
- **PWA**: Service worker in `client/public/sw.js`

## Entry Points

- `/` → Customer splash → `/menu` (customer ordering portal)
- `/employee` → Staff portal (QIROX SYSTEM branding)
- `/manager` → Manager dashboard
- `/api/*` → Express REST API routes

## Key Files

| File | Purpose |
|------|---------|
| `server/index.ts` | Express server, Vite dev middleware setup |
| `server/routes.ts` | All API route handlers |
| `client/src/main.tsx` | React app entry point with I18nextProvider |
| `client/src/App.tsx` | Root component, routing, provider tree |
| `client/src/lib/i18n.ts` | i18next init (Arabic/English, ~1600 lines of translations) |
| `vite.config.ts` | Vite config with alias, warmup, optimizeDeps |

## Environment Variables (Replit Secrets)

- `MONGODB_URI` — MongoDB Atlas connection string
- `SESSION_SECRET` — Express session secret
- `VAPID_PUBLIC_KEY` / `VAPID_PRIVATE_KEY` — Web Push notifications
- `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS` — Email

## Branding

- **Customer portal**: QCAFE / كيوكافيه — logo at `attached_assets/qcafe-logo-customer.svg`
- **Staff portal**: QIROX SYSTEM / قيروكس — logo at `attached_assets/qcafe-logo-staff.svg`
- Banner photos still show original CLUNY CAFE photography (not replaceable)
- Database business config still shows "Cluny Cafe" — can be updated via admin settings

## Important Notes

### Vite Hash Consistency (Critical)
When the Vite dep cache (`node_modules/.vite`) is cleared, the server must fully
rebuild deps BEFORE the browser makes requests. If the browser gets responses from
two different dep build phases, it loads React twice (different `?v=` hashes = separate
module instances), causing "Invalid hook call" errors.

Fix applied:
- `vite.config.ts`: Added `server.warmup` to pre-transform key files on startup
- `vite.config.ts`: Added i18next/react-i18next to `optimizeDeps.include`
- `client/src/main.tsx`: Wraps app in `I18nextProvider` (required by react-i18next v16)
- `client/src/lib/i18n.ts`: Added `initAsync: false` (i18next v25 defaults to async)

After clearing Vite cache, always warm up by curling the key entry points before
taking screenshots or expecting the app to work.

### Service Worker
`client/public/sw.js` — cache version currently `v7`. Bump this version when deploying
to force browsers to clear old caches.

## Running

```bash
npm run dev
```

Server starts on port 5000. Vite dev middleware serves the React app at all non-API routes.
