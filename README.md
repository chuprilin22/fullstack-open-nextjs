# Full Stack Open Next.js blog

Course project for the University of Helsinki's Full Stack Open: Next.js.

## Run locally

```bash
npm install
npm run dev
```

Set `DATABASE_URL` in `.env.local` to a PostgreSQL connection string, run `npx drizzle-kit migrate`, then open `http://localhost:3000/blogs`.

## Current features

- List blogs in descending order by likes.
- Search titles with a shareable `?filter=` URL.
- Create a blog using a Server Action.
- View one blog and add a like using a Server Action.
- Store blogs and users in PostgreSQL with Drizzle ORM.
- Show each user and the blogs they have added.

The project was built with AI assistance under my direction. I reviewed the course requirements and tested the app in development and production modes.
