import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getAllSlugs, getPostBySlug } from "@/lib/posts";

export async function generateStaticParams() {
  return getAllSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata(
  props: PageProps<"/writings/[slug]">
): Promise<Metadata> {
  const { slug } = await props.params;

  try {
    const post = await getPostBySlug(slug);
    return {
      title: `${post.title} | Stephan Iskander`,
      description: post.excerpt,
    };
  } catch {
    return { title: "Post not found | Stephan Iskander" };
  }
}

function formatDate(date: string): string {
  return new Date(date).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}

export default async function WritingPost(props: PageProps<"/writings/[slug]">) {
  const { slug } = await props.params;

  let post;
  try {
    post = await getPostBySlug(slug);
  } catch {
    notFound();
  }

  return (
    <article className="flex flex-col gap-6">
      <Link
        href="/writings"
        className="text-sm text-zinc-500 hover:underline dark:text-zinc-500"
      >
        ← Back to writings
      </Link>

      <header className="flex flex-col gap-2">
        <h1 className="text-2xl font-semibold tracking-tight">
          {post.title}
        </h1>
        <p className="text-sm text-zinc-500 dark:text-zinc-500">
          {formatDate(post.date)}
        </p>
      </header>

      <div
        className="prose-minimal"
        dangerouslySetInnerHTML={{ __html: post.contentHtml }}
      />
    </article>
  );
}
