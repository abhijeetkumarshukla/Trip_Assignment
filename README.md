# Trip_Assignment

A customer enquiry dashboard for Nomichi travel, built with Next.js, Supabase, and Tailwind. The public site lists open journeys and collects enquiries, while the admin panel lets the Nomichi team manage leads, trips, call notes, and WhatsApp follow-up messages.

## Stack

- **Next.js 14** with the App Router and server components
- **Tailwind CSS** for responsive UI and branded visuals
- **Supabase** for Postgres, authentication, and server-side database access
- **OpenAI** support for generating WhatsApp intro messages
- Designed for **Vercel** deployment

## What this app does

### Public traveller site (`/`)
- Displays all trips where `status = OPEN`
- Each trip shows destination, dates, price, description, and seats information
- Includes an enquiry form with validation for name, phone, email, and trip selection
- Saves new enquiries as leads in Supabase with `status = NEW`

### Admin panel (`/admin`)
- Protected with Supabase email/password authentication
- Dashboard shows total leads, status distribution, and leads-per-trip insights
- Leads page includes search and filters for trip, status, and assignment
- Lead detail page supports:
  - updating lead status
  - assigning/unassigning the current user
  - adding call notes
  - generating a WhatsApp intro message

### Trips management
- Admins can view and manage trips from `/admin/trips`
- Trips are loaded from Supabase and can be created, edited, or deleted through the management UI

## Environment variables

Copy `.env.example` to `.env.local` and provide your values:

```bash
NEXT_PUBLIC_SUPABASE_URL=https://<project>.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=<anon-key>
SUPABASE_SERVICE_ROLE_KEY=<service-role-key>   # optional, server-only
OPENAI_API_KEY=<openai-key>                    # optional
```

If `OPENAI_API_KEY` is not configured, the app still works and falls back to a simple template for WhatsApp intros.

## Local development

```bash
npm install
npm run dev
```

Open `http://localhost:3000` after the dev server starts.

## Creating an admin user

1. In Supabase, go to **Authentication → Users → Add user**.
2. Create a new user with email and password.
3. Sign in at `/login` to access the admin panel.

## Key project files

- `app/page.js` — public homepage with trip listing and enquiry form
- `app/login/page.js` — admin sign-in page
- `app/admin/page.js` — dashboard overview
- `app/admin/leads/page.js` — leads list with search and filters
- `app/admin/leads/[id]/page.js` — lead detail and AI intro workflow
- `app/admin/trips/page.js` — trips management screen
- `app/api/enquiries/route.js` — public enquiry submission endpoint
- `lib/supabase-server.js` — server-side Supabase client and auth helpers
- `lib/constants.js` — app status values, formatters, and validators
- `components/LeadDetailClient.js` — lead detail client interactions, notes, status, and AI messaging
- `components/TripsManager.js` — admin trip operations

## Project structure

```
app/
  admin/
    leads/
      [id]/page.js
    trips/page.js
  api/
    enquiries/route.js
  login/page.js
  page.js
components/
  LeadDetailClient.js
  TripsManager.js
  public/
    TripCard.js
    TripGrid.js
    EnquiryForm.js
lib/
  supabase-server.js
  constants.js
package.json
README.md
```

## Notes

- Public enquiries insert leads with `status = NEW`.
- Only `OPEN` trips are shown on the public site.
- The admin panel is secured by Supabase auth and middleware.
- WhatsApp intro generation runs server-side so the OpenAI key is never exposed in the browser.
