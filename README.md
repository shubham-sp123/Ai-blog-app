# Blog App

A Next.js blog app backed by PostgreSQL authentication, post documents, and image data.

## Scripts

```bash
npm install
npm run dev
npm run build
npm run start
```

## Environment Variables

Create a `.env.local` file for local development and add the same variable in Vercel:

```env
POSTGRES_URL=
```

`DATABASE_URL` also works if your Postgres provider uses that name.

For this project, `src/.env` is also supported as a local fallback because the current database variables were added there. Vercel still needs the variables added in the project dashboard.

## Database

The app creates these tables automatically when API routes run:

- `users`
- `sessions`
- `posts`

For Vercel, connect a hosted Postgres provider from the Vercel Marketplace, then map its connection string to `POSTGRES_URL` or `DATABASE_URL`.

## Routes

- `/` - home feed
- `/login` - login
- `/signup` - signup
- `/all-posts` - protected post list
- `/add-post` - protected create post form
- `/edit-post/[slug]` - protected edit post form
- `/post/[slug]` - post detail page
