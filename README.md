# RK Online Store

Mobile-friendly RK Online Store progressive web app (PWA), built with React, TypeScript and Vite.

## Setup
1. Install dependencies with `npm install`.
2. Copy `.env.example` to `.env` and set `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY`.
3. Run `npm run dev` for development or `npm run build` for production.
4. Apply `supabase/schema.sql` to the intended Supabase project before using live orders/admin.

Never expose the Supabase service-role key in browser environment variables.
