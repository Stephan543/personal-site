import Link from "next/link";
import type { Metadata } from "next";
import { getAllPosts } from "@/lib/posts";

export const metadata: Metadata = {
  title: "Writings | Stephan Iskander",
  description:
    "Thoughts on philosophy, theology, business, and self-actualization.",
};

function formatDate(date: string): string {
  return new Date(date).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}

export default function WritingsIndex() {
  const posts = getAllPosts();

  return (
    <section className="flex flex-col gap-10">
      <div className="flex flex-col gap-2">
        <h1 className="text-2xl font-semibold tracking-tight">Writings</h1>
        <p className="text-zinc-600 dark:text-zinc-400">
          Philosophy, theology, business, and self-actualization — thoughts
          as they come.
        </p>
      </div>

      {posts.length === 0 ? (
        <p className="text-zinc-500 dark:text-zinc-500">
          No posts yet. Check back soon.
        </p>
      ) : (
        <ul className="flex flex-col gap-8">
          {posts.map((post) => (
            <li key={post.slug}>
              <Link href={`/writings/${post.slug}`} className="group block">
                <h2 className="text-lg font-medium text-zinc-900 group-hover:underline dark:text-zinc-100">
                  {post.title}
                </h2>
                <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-500">
                  {formatDate(post.date)}
                </p>
                <p className="mt-2 text-zinc-600 dark:text-zinc-400">
                  {post.excerpt}
                </p>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
