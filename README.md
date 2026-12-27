# Toppers Classroom

Bangla-first educational coaching website built with Next.js App Router, TypeScript, Tailwind CSS, Lucide, Framer Motion, React Hook Form, Zod and MongoDB. Includes public pages, admissions, contact inquiries, admin content management and CSV export.

## Setup

1. Install Node.js 20.9+ (Node 22 LTS recommended) and npm.
2. In this folder run `npm install`.
3. Copy `.env.example` to `.env.local`. To enable database features, set `MONGODB_URI` to the complete connection URI from MongoDB Atlas > Connect > Drivers and set the database name. The sample leaves this value blank for demo mode; never deploy a sample or placeholder hostname. Configure Atlas network access for your deployment.
4. Generate a random session password of at least 32 characters. Set `ADMIN_EMAIL` and a bcrypt password hash in `ADMIN_PASSWORD_HASH`. Generate a hash locally with `node -e "require('bcryptjs').hash(process.argv[1],12).then(console.log)" 'YOUR_PASSWORD'` (avoid putting real secrets in shell history; alternatively use an interactive prompt). Do not commit secrets.
5. Run `npm run dev` and open http://localhost:3000.
6. Visit `/admin`, sign in, then click **Seed initial content**. This inserts the supplied courses, teachers and contact settings without overwriting existing records. Without MongoDB the public site runs in demo mode, with WhatsApp inquiry instead of form submission.
7. Configure notices, routines, verified testimonials and contact settings in the dashboard. For a testimonial to appear set `verified` to `yes` only after obtaining permission and verifying the feedback. Use unique lowercase hyphenated slugs.

## Routes

- `/`, `/about`, `/courses`, `/courses/[slug]`, `/teachers`, `/routine`, `/notices`, `/notices/[slug]`, `/admission`, `/contact`
- `/admin` and `/admin/{applications,courses,teachers,routine,notices,testimonials,settings,inquiries}`
- `/api/[...path]` handles forms, login/logout, protected content management, and seed operations.

## Structure

```
app/
  layout.tsx
  globals.css
  [[...route]]/page.tsx
  api/[...path]/route.ts
components/
  Site.tsx
  Forms.tsx
lib/
  auth.ts
  db.ts
  data.ts
  validation.ts
.env.example
```

## Content and operations

- Applications and contact inquiries are stored in MongoDB. A client-generated submission token makes retries idempotent; the server returns a reference number after persistence.
- Admin authentication uses an environment-configured bcrypt hash and an encrypted HTTP-only session. Admin data APIs require an authenticated session.
- Public forms and login have database-backed request limits. For production, configure a TTL index on `limits.expires` and use a trusted reverse proxy with appropriate forwarded headers. Add a unique index on `applications.token` and `inquiries.token` for concurrent duplicate protection; use unique indexes on `slug` in each content collection. Set up backups, access controls and retention policies for student data.
- Phone numbers and address are seeded from the supplied specification. WhatsApp defaults to the first phone. Set a verified HTTPS map URL in settings to enable directions. No map coordinates or official social links are assumed.
- The hero uses a remote illustrative classroom photograph from Unsplash. Replace with institution-owned or appropriately licensed photos before launch. Teacher placeholders are intentional. Replace the logo mark with the official logo when supplied.
- Language switching covers primary navigation and major section headings; detailed academic content and forms remain Bangla-first. Extend translation dictionaries for a fully bilingual experience.
- The interface uses custom reusable components styled with Tailwind configuration and CSS; shadcn/ui components can be added via its CLI. No fabricated notices, routines or testimonials are seeded.

## Production deployment

1. Create a MongoDB Atlas database and restricted application user. In Vercel, set `MONGODB_URI` to the exact URI from Atlas > Connect > Drivers. The hostname after `@` must be your real cluster host (for example, `cluster0.xxxxx.mongodb.net`), not the word `CLUSTER`; URL-encode special characters in the database user's password. Also set `MONGODB_DB`, `SESSION_PASSWORD` (at least 32 random characters), `ADMIN_EMAIL`, and a valid bcrypt `ADMIN_PASSWORD_HASH`.
2. Run `npm run build` locally or in CI, then deploy the Next.js project. Set `NEXT_PUBLIC_SITE_URL` to your public HTTPS origin.
3. Sign in at `/admin`, seed the content, confirm all contact information and WhatsApp, and publish real routines and notices.
4. Test admissions, duplicate retries, admin access, mobile layout and CSV export on the deployed site. Configure monitoring, backups and a privacy policy appropriate for collecting student and guardian data.

## Notes

The project is a runnable implementation scaffold, not a deployed service. Production configuration and institution-approved content are required. No real fees, class times, testimonials or student statistics are invented.
