import { siteConfig } from "@/data/portfolio";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-zinc-200 bg-zinc-50 px-6 py-8 dark:border-zinc-800 dark:bg-zinc-950">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 sm:flex-row">
        <p className="text-sm text-zinc-500 dark:text-zinc-400">
          © {year} {siteConfig.name} · {siteConfig.company}
        </p>
        <p className="text-sm text-zinc-400 dark:text-zinc-600">
          Engineering Plant Document Hub — Built with Next.js
        </p>
      </div>
    </footer>
  );
}
