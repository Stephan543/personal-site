import Link from "next/link";

export default function Home() {
  return (
    <section className="flex flex-col gap-6">
      <h1 className="text-2xl font-semibold tracking-tight">
        Hi, I&apos;m Stephan Iskander.
      </h1>

      <p className="text-zinc-600 dark:text-zinc-400">
        I&apos;m a programmer and small business owner. I really enjoy making
        and fixing things, and helping others do the same.
      </p>

      <p className="text-zinc-600 dark:text-zinc-400">
        In my{" "}
        <Link href="/writings" className="underline underline-offset-2">
          writings
        </Link>
        , I get my thoughts out — on philosophy, theology, business, and
        self-actualization.
      </p>
    </section>
  );
}
