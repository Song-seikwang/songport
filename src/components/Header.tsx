import { navLinks, siteConfig } from "@/data/portfolio";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-zinc-200/80 bg-white/90 backdrop-blur-md dark:border-zinc-800/80 dark:bg-zinc-950/90">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
        <div className="flex flex-col leading-tight">
          <span className="text-base font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
            {siteConfig.name}
          </span>
          <span className="text-xs text-zinc-500 dark:text-zinc-400">
            {siteConfig.company}
          </span>
        </div>

        <nav className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-zinc-600 transition-colors hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-50"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <span className="rounded-full bg-blue-600 px-3 py-1 text-xs font-semibold text-white dark:bg-blue-500">
          Plant Eng.
        </span>
      </div>
    </header>
  );
}
