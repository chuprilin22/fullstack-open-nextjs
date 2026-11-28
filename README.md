# Full Stack Open Next.js blog

Course project for the University of Helsinki's Full Stack Open: Next.js.

## Run locally

```bash
npm install
npm run dev
```

Set `DATABASE_URL` and `AUTH_SECRET` in `.env.local`, run `npx drizzle-kit migrate`, then open `http://localhost:3000`.

For the course's browser tests, use a separate database in `.env.test` with `DATABASE_URL`, `NEXTAUTH_SECRET`, and `NEXTAUTH_URL=http://localhost:3000`. Apply its schema with `NODE_ENV=test npx drizzle-kit push` (in PowerShell, set `$env:NODE_ENV='test'` first), then run `npm run test:e2e`. The test reset endpoint clears the test database before each case.

## Current features

- List blogs in descending order by likes.
- Search titles with a shareable `?filter=` URL.
- Create a blog using a Server Action.
- View one blog and add a like using a Server Action.
- Store blogs and users in PostgreSQL with Drizzle ORM.
- Show each user and the blogs they have added.
- Register and log in with a hashed password.
- Maintain a personal reading list and generate a bearer API token.
- Render the home page from MDX and style the app with Tailwind CSS.
- Run the official course Playwright suite in GitHub Actions.

The project was built with AI assistance under my direction. I reviewed the course requirements and tested the app in development and production modes.
