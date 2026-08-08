Stephan Iskander's personal site — a minimalist home page plus a markdown-driven writings section.

Built with Next.js (App Router) + TypeScript + Tailwind CSS.

## Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Publishing a post

Drop a new markdown file into `content/posts/`. The filename (minus `.md`)
becomes the URL slug — no route code to write.

```
content/posts/my-new-post.md  →  /writings/my-new-post
```

Each post needs frontmatter with `title`, `date` (`YYYY-MM-DD`), and
`excerpt`, followed by the markdown body. See
[`content/posts/example-post.md`](./content/posts/example-post.md) for a
template.

## Build

```bash
npm run build
```

All posts found in `content/posts/` are statically generated at build
time via `generateStaticParams` in `app/writings/[slug]/page.tsx`.
