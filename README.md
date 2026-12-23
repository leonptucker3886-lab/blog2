# blog2 — LeonLink Blog

A small Next.js 15 (App Router, TypeScript, Tailwind CSS) site that extends [leonlink.net](https://www.leonlink.net). It shows published articles from BabyLoveGrowth.

## Routes

- `/` — intro page that links to the blog
- `/blog` — paginated article list
- `/blog/[slug]` — article page (title, meta description, canonical, Open Graph, JSON-LD)
- `/blog/tag/[slug]` — tag pages
- `/blog/sitemap.xml` — blog sitemap
- `/robots.txt` — robots file with the sitemap link

## Environment variables

| Name | Where | Purpose |
| --- | --- | --- |
| `BABYLOVEGROWTH_BLOG_API_KEY` | Server only (never `NEXT_PUBLIC_`) | Reads published articles |
| `NEXT_PUBLIC_SITE_URL` | Build and runtime | Production URL, no trailing slash. Used for canonical, sitemap and robots URLs |

Set both in Vercel: Settings → Environment Variables, for **Production** and **Preview**, then redeploy.

## Local dev

```bash
npm install
npm run dev
```

Pages cache for one hour (`revalidate = 3600`). Article pages render on first visit (`generateStaticParams` returns `[]`).
