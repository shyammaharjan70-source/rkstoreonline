# RK Online Store

Mobile-friendly Nepali diaper shop PWA built with React, TypeScript, Vite and Supabase.

## Run locally
1. `npm install`
2. Copy `.env.example` to `.env.local`.
3. Set `VITE_SUPABASE_URL` and `VITE_SUPABASE_PUBLISHABLE_KEY` using the RK Store Supabase project values.
4. Run `npm run dev` or `npm run build`.

## Database and security
The RK Store database schema and atomic `place_order` function have been applied to the configured Supabase project. Tables use Row Level Security. Never put a Supabase service-role/secret key in this frontend. Use only the publishable key.

To enable Admin, create the admin user in Supabase Authentication, then add its Auth user UUID to `public.profiles` with role `admin`:

```sql
insert into public.profiles (id, role) values ('AUTH-USER-UUID','admin') on conflict (id) do update set role='admin';
```

Add products from Admin after signing in. Customer checkout requires browser GPS permission and a delivery address.

## Deployment
Connect this repository to a separate Vercel project named `rkstoreonline`. Set `VITE_SUPABASE_URL` and `VITE_SUPABASE_PUBLISHABLE_KEY` for Production, Preview and Development, then deploy `main`. Build: `npm run build`; output: `dist`.
