---
title: "Example Post: How This Blog Works"
date: "2026-08-08"
excerpt: "A template post explaining the frontmatter and markdown this blog expects — copy this file to publish a new one."
---

This is an example post. Copy this file into `content/posts/`, rename it to
whatever you want (the filename becomes the URL slug), and edit the
frontmatter and body below.

## Frontmatter

Every post needs three fields at the top of the file, between the `---`
lines:

- `title` — shown as the page title and in the blog list
- `date` — `YYYY-MM-DD`, used for sorting posts newest-first
- `excerpt` — a one-line summary shown on the `/blog` index

## Writing the body

Everything below the frontmatter is regular markdown. A few things you can do:

Standard **bold** and *italic* text, and [links](https://github.com/Stephan543) work as expected.

A list of ideas:

- Keep posts short and focused
- One idea per post is fine
- Ship it, revise later

A code block:

```ts
function slugFromFilename(filename: string): string {
  return filename.replace(/\.md$/, "");
}
```

That's it — no build step to wire up a new route. Save the file, and the post
appears on `/blog` and at `/blog/your-filename`.
