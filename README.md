# Full Stack Open Next.js blog

Course project for the University of Helsinki's Full Stack Open: Next.js.

## Run locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000/blogs`. The current version stores blogs in memory, so changes reset when the server restarts. A PostgreSQL database will replace this in the next course chapter.

## Current features

- List blogs in descending order by likes.
- Search titles with a shareable `?filter=` URL.
- Create a blog using a Server Action.
- View one blog and add a like using a Server Action.

The project was built with AI assistance under my direction. I reviewed the course requirements and tested the app in development and production modes.
