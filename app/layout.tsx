import type { Metadata } from "next";
import Link from "next/link";
import { Inter } from "next/font/google";
import { GitHubIcon, LinkedInIcon, MailIcon } from "@/components/icons";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Stephan Iskander",
  description:
    "Programmer and small business owner. Writing on philosophy, theology, business, and self-actualization.",
};

const links = [
  { href: "https://github.com/Stephan543", label: "GitHub", Icon: GitHubIcon },
  {
    href: "https://www.linkedin.com/in/stephaniskander/",
    label: "LinkedIn",
    Icon: LinkedInIcon,
  },
  { href: "mailto:stephan.iskander@gmail.com", label: "Email", Icon: MailIcon },
];

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${inter.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col bg-white text-zinc-800 dark:bg-black dark:text-zinc-200">
        <header className="border-b border-zinc-100 dark:border-zinc-900">
          <nav className="mx-auto flex w-full max-w-2xl items-center justify-between px-6 py-5">
            <Link href="/" className="font-medium tracking-tight">
              Home
            </Link>
            <Link
              href="/writings"
              className="text-sm text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-50"
            >
              Writings
            </Link>
          </nav>
        </header>

        <main className="mx-auto w-full max-w-2xl flex-1 px-6 py-12">
          {children}
        </main>

        <footer className="border-t border-zinc-100 dark:border-zinc-900">
          <div className="mx-auto flex w-full max-w-2xl flex-col gap-3 px-6 py-8 text-sm text-zinc-500 dark:text-zinc-500 sm:flex-row sm:items-center sm:justify-between">
            <p>&copy; {new Date().getFullYear()} Stephan Iskander</p>
            <div className="flex gap-4">
              {links.map(({ href, label, Icon }) => (
                <a
                  key={href}
                  href={href}
                  aria-label={label}
                  title={label}
                  className="text-zinc-500 hover:text-zinc-800 dark:text-zinc-500 dark:hover:text-zinc-300"
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                >
                  <Icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
