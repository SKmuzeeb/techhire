# Technicians website

Next.js website for Technicians, hosted on Zoho Catalyst AppSail.

```bash
npm install
npm run dev          # http://localhost:3000
npm run build        # production build
npm run deploy:dev   # build, pack and deploy to Catalyst development
```

Copy `.env.example` to `.env.local` for local work, and to `.env.deploy` for deployments. Neither file is committed.

- `NEXT_PUBLIC_SITE_URL`: the real domain. Until it is set, search engines are blocked. It is read during the build.
- `SMTP_PASS`: password of the mailbox that sends the enquiry emails.

Before the first deployment on a computer, choose the Catalyst project with `catalyst project:use`.
Text lives in `src/data` and `src/config/site.ts`.
