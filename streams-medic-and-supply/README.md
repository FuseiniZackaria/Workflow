# Streams Medic and Supply – corporate website

React + TypeScript + Tailwind CSS + Supabase (Postgres, Auth, Storage) + Lucide icons.

## Run in VS Code (first time)
1. Install **Node.js 20 or newer** from https://nodejs.org (LTS).
2. Unzip this folder, then in VS Code: **File → Open Folder…** and choose `streams-medic-and-supply`.
3. Open the terminal (**Terminal → New Terminal**) and run:
   ```bash
   npm install
   npm run dev
   ```
4. Open the address it prints (http://localhost:5173). The admin is at http://localhost:5173/admin (demo login shown on the page).

## Run locally
```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build in dist/
```

## Two modes
| Mode | When | Admin login | Data |
|---|---|---|---|
| **Demo** | No `.env` | `admin@demo.local` / `demo1234` (shown on the login page) | Saved only in the visitor's browser (localStorage). For previewing only; **not secure** |
| **Live** | `VITE_SUPABASE_URL` + `VITE_SUPABASE_ANON_KEY` set | Real Supabase Auth, role-checked | Postgres + Storage, protected by Row Level Security |

## Go live (about 15 minutes)
1. Create a Supabase project. In **SQL Editor** run `supabase/schema.sql`.
2. **Authentication → Users → Add user** (email + password) for each staff member.
3. Grant access: `insert into profiles (id, role) select id, 'admin' from auth.users where email = 'you@company.com';` (use `'editor'` for staff who should not delete enquiries or manage roles).
4. Copy `.env.example` to `.env` and paste the **anon** key and URL (Project Settings → API). Never use the service_role key in the frontend.
5. Deploy the `dist/` folder (Netlify, Vercel, Cloudflare Pages). SPA rewrites are included (`public/_redirects`, `vercel.json`); set the two env vars in the host.
6. Enquiry email alerts: Supabase → Database → Webhooks on `enquiries` INSERT → an Edge Function / Zapier / Make hook that emails the company. WhatsApp contact works without any setup.

## Security model
- Visitors can only **insert** enquiries (validated in SQL) and read **published** content.
- Everything else needs a signed-in user with a row in `profiles`; no row = no dashboard.
- `/admin` is not linked in the main navigation (only a small "Staff login" footer link).
- Only the public anon key ships to the browser.

## Editing content (no code)
`/admin`: company text, mission/vision/values, contact details, founder bio + portrait, pharmaceutical and poultry products, categories, drugstore branches (address, hours, services, map, photo), gallery, and enquiry tracking (filter by division, status, notes, CSV export).

## Placeholders to replace
Branch details, head-office address, email, social links, registration/licence note, founder portrait (pick one in Admin → Company & content), pharmaceutical catalogue. Nothing has been invented; empty areas show clearly labelled placeholders.

## International readiness
`countries` table plus `country_code` on products, branches and categories; per-country currency and regulatory notes can be stored. The site does not claim international operations.
