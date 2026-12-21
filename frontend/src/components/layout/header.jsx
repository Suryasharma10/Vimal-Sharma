const navLinks = [
  { label: "Home", href: "/" },
  { label: "Profile", href: "/profile" },
  { label: "Experience", href: "/experience" },
  { label: "Materials", href: "/materials" },
  { label: "Projects", href: "/projects" },
  { label: "Contact", href: "/contact" },
];

export default function Header({ theme, onToggleTheme }) {
  return (
    <header className="border-b border-stone-200 bg-transparent dark:border-stone-800 dark:bg-transparent">
      <div className="mx-auto flex w-full max-w-7xl flex-wrap items-center justify-between gap-x-8 gap-y-4 px-4 py-4 sm:px-6 lg:px-8">
        <a href="/" className="flex min-h-12 items-center gap-3 text-sm font-bold tracking-[0.12em] text-stone-900 dark:text-stone-100 sm:text-base">
          <img
            src="/images/profile/as-infra-logo.png"
            alt=""
            className="h-11 w-11 rounded-lg object-cover ring-1 ring-stone-300 dark:ring-white/20"
          />
          <span>A S INFRA &amp; TRADING</span>
        </a>

        <div className="flex w-full flex-wrap items-center justify-between gap-4 sm:w-auto">
          <nav
            aria-label="Main navigation"
            className="flex flex-wrap gap-x-5 gap-y-2 text-sm font-medium sm:gap-x-6"
          >
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="py-1 text-stone-700 hover:text-amber-800 dark:text-stone-300 dark:hover:text-amber-400"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
            aria-pressed={theme === "dark"}
            className="rounded-md border border-stone-300 px-3 py-1.5 text-sm font-medium hover:border-amber-800 hover:text-amber-800 dark:border-stone-700 dark:hover:border-amber-400 dark:hover:text-amber-400"
          >
            {theme === "light" ? "Dark mode" : "Light mode"}
          </button>
        </div>
      </div>
    </header>
  );
}


