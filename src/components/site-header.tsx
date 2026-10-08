"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { useLenis } from "lenis/react";
import { LogoMark } from "@/components/logo-mark";
import { ThemeToggle } from "@/components/theme-toggle";
import { site } from "@/lib/site";

const links = ["Work", "Skills", "About", "Contact"];

const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white";

const ease = [0.16, 1, 0.3, 1] as const;

// Fixed over every section. It's drawn in white with a difference blend, so it
// inverts against whatever is behind it: white on black, black on white.
// On phones the links move into a full-screen menu that opens beneath it.
// It slides away while you scroll down to read and returns when you scroll up.
export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const lenis = useLenis();
  const firstLink = useRef<HTMLAnchorElement>(null);
  const [hidden, setHidden] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (y) => {
    const previous = scrollY.getPrevious() ?? 0;
    if (Math.abs(y - previous) < 4) return;
    setHidden(y > previous && y > 160);
  });

  useEffect(() => {
    if (!open) return;
    lenis?.stop();
    document.documentElement.style.overflow = "hidden";
    firstLink.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      lenis?.start();
      document.documentElement.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open, lenis]);

  // Close first so scrolling is unlocked, then glide to the section.
  function go(e: React.MouseEvent<HTMLAnchorElement>, id: string) {
    e.preventDefault();
    setOpen(false);
    requestAnimationFrame(() => {
      if (lenis) lenis.scrollTo(`#${id}`, { duration: 1.4, easing: (t) => 1 - Math.pow(1 - t, 4) });
      else document.getElementById(id)?.scrollIntoView();
    });
  }

  return (
    <>
      <motion.header
        animate={{ y: hidden && !open ? "-110%" : "0%" }}
        transition={{ duration: 0.45, ease }}
        className="pointer-events-none fixed inset-x-0 top-0 z-50 flex items-center justify-between px-5 py-4 text-white mix-blend-difference md:px-10 md:py-7">
        <a
          href="#top"
          onClick={(e) => go(e, "top")}
          className={`pointer-events-auto flex items-center gap-2.5 rounded-sm font-display text-lg font-semibold tracking-tight ${focusRing}`}
        >
          <LogoMark className="size-8 shrink-0" />
          <span className="max-sm:sr-only">Code by {site.name}</span>
        </a>

        <div className="pointer-events-auto flex items-center gap-3 md:gap-8">
          <nav aria-label="Main" className="hidden gap-8 md:flex">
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
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className={`relative grid size-10 place-items-center rounded-full border border-current/25 md:hidden ${focusRing}`}
          >
            <motion.span
              aria-hidden
              animate={open ? { rotate: 45, y: 0 } : { rotate: 0, y: -3.5 }}
              transition={{ duration: 0.4, ease }}
              className="absolute h-[1.5px] w-4 rounded-full bg-current"
            />
            <motion.span
              aria-hidden
              animate={open ? { rotate: -45, y: 0 } : { rotate: 0, y: 3.5 }}
              transition={{ duration: 0.4, ease }}
              className="absolute h-[1.5px] w-4 rounded-full bg-current"
            />
          </button>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            initial={{ clipPath: "circle(0% at calc(100% - 2.5rem) 2.25rem)" }}
            animate={{ clipPath: "circle(150% at calc(100% - 2.5rem) 2.25rem)" }}
            exit={{ clipPath: "circle(0% at calc(100% - 2.5rem) 2.25rem)" }}
            transition={{ duration: 0.7, ease: [0.65, 0, 0.35, 1] }}
            className="fixed inset-0 z-40 flex flex-col justify-between bg-background px-5 pt-28 pb-[max(2rem,env(safe-area-inset-bottom))] md:hidden"
          >
            <nav aria-label="Mobile">
              <ul className="border-t border-foreground/15">
                {links.map((item, i) => (
                  <li key={item} className="overflow-hidden border-b border-foreground/15">
                    <motion.a
                      ref={i === 0 ? firstLink : undefined}
                      href={`#${item.toLowerCase()}`}
                      onClick={(e) => go(e, item.toLowerCase())}
                      initial={{ y: "100%" }}
                      animate={{ y: "0%" }}
                      exit={{ y: "100%" }}
                      transition={{ duration: 0.6, ease, delay: 0.15 + i * 0.06 }}
                      className="block py-4 font-display text-[13vw] leading-none font-extrabold tracking-[-0.01em] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring"
                    >
                      {item}
                    </motion.a>
                  </li>
                ))}
              </ul>
            </nav>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1, transition: { delay: 0.45 } }}
              exit={{ opacity: 0, transition: { duration: 0.15 } }}
              className="flex flex-col gap-1 text-muted-foreground"
            >
              <a href={`mailto:${site.email}`} className="w-fit text-foreground">
                {site.email}
              </a>
              <a href={site.phone.href} className="w-fit">
                {site.phone.display}
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
