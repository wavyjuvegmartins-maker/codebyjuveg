import { ThemeToggle } from "@/components/theme-toggle";
import { site } from "@/lib/site";

const links = ["Work", "About", "Contact"];

const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white";

// Fixed over every section. It's drawn in white with a difference blend, so it
// inverts against whatever is behind it: white on black, black on white.
export function SiteHeader() {
  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50 flex items-center justify-between px-5 py-5 text-white mix-blend-difference md:px-10 md:py-7">
      <a
        href="#top"
        className={`pointer-events-auto rounded-sm font-display text-lg font-semibold tracking-tight ${focusRing}`}
      >
        Code by {site.name}
      </a>
      <div className="pointer-events-auto flex items-center gap-4 md:gap-8">
        <nav aria-label="Main" className="flex gap-4 text-sm md:gap-8 md:text-base">
          {links.map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className={`rounded-sm text-white/70 transition-colors hover:text-white ${focusRing}`}
            >
              {item}
            </a>
          ))}
        </nav>
        <ThemeToggle className={focusRing} />
      </div>
    </header>
  );
}
