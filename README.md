# Journey to Sri Ayodhya Dham 2027 — Mayapur Institute Yatras

An editorial pilgrimage webpage and registration system built with **Next.js 14 (App Router)**, **TypeScript**, **Tailwind CSS**, and **Supabase**.

Designed as a companion destination for readers of the **ISKCON News** feature on the **Ahobilam Yatra 2026**, the site showcases memories, photographs, films, and devotee reflections from Ahobilam while introducing the upcoming **Sri Ayodhya Dham Yatra during Damodara Month 2027** with a free interest registration form and a protected Admin Dashboard.

---

## Features

### 1. Public Pilgrimage Experience (`/ayodhya-yatra-2027`, redirected from `/`)
- **Journey to Sri Ayodhya Dham 2027 Hero**: Editorial welcome paired with framed Ayodhya Dham photographs (Sri Ram Mandir illuminated at night, Sri Ram Lalla darshan, and the grand temple courtyard).
- **Ahobilam Yatra 2026 Photo Journal**:
  - 39 deduplicated, captioned photographs organized into *Sacred Darshan*, *Nallamala Parikrama*, *Kirtan & Sanga*, and *Yatra Moments*.
  - Natural masonry photo wall with category filter tabs, **Show more / Show less** toggle, and a keyboard-navigable full-screen lightbox (`Esc`, `←`, `→`).
- **Films & Pilgrim Reflections**:
  - Auto-playing **Ahobilam 2026 Memory Film** reel with play/pause and slide scrubber controls.
  - Video highlight cards with modal player (supports YouTube IDs or local `.mp4` files via `src/data/yatraData.ts`).
  - Pull-quote reflections from the Nallamala hills.
- **Ayodhya Dham Yatra 2027 Showcase**:
  - Dedicated 5-photo Ayodhya Dham gallery with lightbox preview and 4 numbered chapters outlining the **Damodara (Kartik) Month 2027** pilgrimage (*dates, itinerary, and stay arrangements to be announced*).
- **Free Interest Registration Form**:
  - Non-binding, zero-payment form collecting Full Name, WhatsApp Number, Email, City & Country, optional ISKCON Temple/Sangha, Approximate Devotee Count, Stay Preference, Referral Source, and Notes.
  - Returns a unique reference ID (`AYO27-...`) on submission.

### 2. Supabase Persistence & Fallback Storage
- Stores registrations in **Supabase** (`public.yatra_registrations`) with Row Level Security and Realtime updates enabled via [`supabase/schema.sql`](supabase/schema.sql).
- Automatically falls back to atomic local JSON storage (`data/ayodhya-2027-registrations.json`) when Supabase environment variables are not configured.
- Optional `YATRA_WEBHOOK_URL` support to mirror submissions to Google Sheets or an external webhook.

### 3. Separate Admin Login & Live Auto-Sync Dashboard
- **Admin Login Page (`/ayodhya-yatra-2027/admin/login`)**: Signed HTTP-only cookie session authentication (`HMAC-SHA256`) supporting comma-separated admin emails via `YATRA_ADMIN_EMAIL`.
- **Admin Dashboard (`/ayodhya-yatra-2027/admin`)**:
  - Live Auto-Sync (4-second polling, window-focus refresh, and Supabase Realtime subscription when configured).
  - Status badge indicating **`Supabase Connected`** vs **`Local JSON Fallback`**.
  - **All-in-One Table** and **Detail Cards** views displaying every participant's submitted details.
  - Search, status filters (`New`, `Contacted`, `Confirmed`, `Waitlist`), inline coordinator notes, one-click **WhatsApp** outreach links, and **Export CSV**.

---

## Routes & API Endpoints

| Route | Purpose |
| :--- | :--- |
| `/` | Redirects to `/ayodhya-yatra-2027` |
| `/ayodhya-yatra-2027` | Main Ayodhya Yatra 2027 & Ahobilam 2026 webpage |
| `/ayodhya-yatra-2027/admin/login` | Admin sign-in page |
| `/ayodhya-yatra-2027/admin` | Protected registrations dashboard (redirects to login if unauthenticated) |
| `/institute` | Mayapur Institute courses & AI advisor page |
| `POST /api/yatra-registrations` | Public endpoint to submit a registration |
| `GET / PATCH / DELETE /api/yatra-registrations` | Protected admin endpoints (supports `?format=csv` on `GET`) |
| `POST /api/admin/login`, `POST /api/admin/logout`, `GET /api/admin/session` | Admin session authentication endpoints |

---

## Tech Stack

- **Framework:** Next.js 14 (`App Router`), React 18, TypeScript 5
- **Styling & Fonts:** Tailwind CSS 3, `Cormorant Garamond` & `Plus Jakarta Sans` (`next/font/google`), `lucide-react`
- **Database:** Supabase (`@supabase/supabase-js`)
- **AI Chatbot (`/institute`):** Groq SDK (`groq-sdk`)

---

## Getting Started

### 1. Prerequisites
- **Node.js** 18+ or 20+
- A **Supabase** project (optional for local UI preview; required for cloud persistence)

### 2. Install Dependencies
```bash
npm install
```

### 3. Set Up Supabase Database
1. Open your Supabase project → **SQL Editor** → **New query**.
2. Paste and run the contents of [`supabase/schema.sql`](supabase/schema.sql).
   - This creates `public.yatra_registrations`, sets up the `updated_at` trigger, grants API role permissions, enables Row Level Security, and adds the table to `supabase_realtime`.

### 4. Configure Environment Variables
Copy `.env.local.example` to `.env.local`:
```bash
cp .env.local.example .env.local
```

Fill in `.env.local`:
```env
# Supabase Configuration
NEXT_PUBLIC_SUPABASE_URL=https://your-project-id.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-or-publishable-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-or-secret-key

# Admin Login Credentials (/ayodhya-yatra-2027/admin/login)
# Supports multiple comma-separated emails
YATRA_ADMIN_EMAIL=admin@mayapurinstitute.org
YATRA_ADMIN_PASSWORD=your-strong-admin-password
YATRA_SESSION_SECRET=optional-random-session-secret

# Optional: Groq API Key for /institute AI chatbot
GROQ_API_KEY=

# Optional: Webhook URL (e.g., Google Apps Script) to mirror registrations
YATRA_WEBHOOK_URL=
```

### 5. Run the App
```bash
# Development server
npm run dev

# Or production build & start
npm run build
npm run start
```

Open **http://localhost:3000** (redirects to `/ayodhya-yatra-2027`) and **http://localhost:3000/ayodhya-yatra-2027/admin/login** for the Admin Panel.

---

## Customizing Content & Videos

- **Ahobilam & Ayodhya Photos, Videos, and Quotes:** Edit [`src/data/yatraData.ts`](src/data/yatraData.ts).
  - To embed YouTube clips in the video modal, uncomment `youtubeId` inside `AHOBILAM_VIDEOS` (or add `mp4Url` pointing to a file in `public/videos/`).
- **Photo Assets:**
  - `public/images/ahobilam-2026/` (`ahobilam-01.jpg` – `ahobilam-39.jpg`)
  - `public/images/ayodhya-2027/` (`ayodhya-mandir-night.jpg`, `ayodhya-ram-lalla.jpg`, `ayodhya-mandir-courtyard.jpg`, `ayodhya-mandir-sunrise.jpg`, `ayodhya-ram-lalla-closeup.jpg`)

---

## Project Structure

```text
├── public/
│   └── images/
│       ├── ahobilam-2026/            # 39 Ahobilam Yatra 2026 photographs
│       └── ayodhya-2027/             # 5 Ayodhya Dham photographs
├── supabase/
│   └── schema.sql                    # Supabase table, grants, RLS & Realtime setup
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   ├── admin/                # login, logout, session routes
│   │   │   ├── chat/                 # Groq chatbot API for /institute
│   │   │   └── yatra-registrations/  # CRUD + CSV export API
│   │   ├── ayodhya-yatra-2027/
│   │   │   ├── admin/
│   │   │   │   ├── login/page.tsx    # Separate admin login page
│   │   │   │   └── page.tsx          # Auto-syncing admin dashboard
│   │   │   ├── layout.tsx            # Fonts & SEO metadata
│   │   │   └── page.tsx              # Main yatra page
│   │   ├── institute/page.tsx        # Mayapur Institute demo page
│   │   └── page.tsx                  # Redirects / -> /ayodhya-yatra-2027
│   ├── components/
│   │   └── yatra/                    # Navbar, Hero, Memories, Videos, Ayodhya, Form, Footer
│   ├── data/
│   │   └── yatraData.ts              # Photos, videos, reflections & Ayodhya chapters
│   └── lib/
│       ├── adminAuth.ts              # Signed cookie session helpers
│       ├── supabaseServer.ts         # Supabase server client
│       └── yatraRegistrations.ts     # Supabase + local JSON persistence & CSV export
├── .env.local.example
└── package.json
```

---

## Deploying to Vercel

1. Push this repository to GitHub.
2. Import the repository at **https://vercel.com** (**Add New → Project**).
3. Add the environment variables from `.env.local` (`NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`, `YATRA_ADMIN_EMAIL`, `YATRA_ADMIN_PASSWORD`, and `YATRA_SESSION_SECRET`) in **Project Settings → Environment Variables**.
4. Deploy—your public link (`https://<your-domain>/ayodhya-yatra-2027`) and admin login (`https://<your-domain>/ayodhya-yatra-2027/admin/login`) will persist all registrations directly to Supabase.
