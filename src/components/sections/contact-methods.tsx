"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Check, Copy } from "lucide-react";
import { site } from "@/lib/site";

const methods = [
  { label: "Email", value: site.email, href: `mailto:${site.email}` },
  { label: "Phone", value: site.phone.display, href: site.phone.href },
];

const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring";

// Long addresses may wrap, but only before the @, never mid-word.
function breakable(value: string) {
  const at = value.indexOf("@");
  if (at < 0) return value;
  return (
    <>
      {value.slice(0, at)}
      <wbr />
      {value.slice(at)}
    </>
  );
}

// Email and phone as rows in the same hairline style as the rest of the page.
// The row opens the mail app or dialer; the button copies the value.
export function ContactMethods() {
  return (
    <ul className="border-t border-foreground/15">
      {methods.map((method) => (
        <li key={method.label} className="flex items-center gap-4 border-b border-foreground/15">
          <a
            href={method.href}
            className={`group flex min-w-0 flex-1 flex-col gap-1 rounded-sm py-5 ${focusRing}`}
          >
            <span className="text-sm text-muted-foreground">{method.label}</span>
            <span className="flex items-center gap-2 text-lg break-words transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-2 md:text-xl">
              <span>{breakable(method.value)}</span>
              <ArrowUpRight
                aria-hidden
                className="size-4 shrink-0 opacity-0 transition-opacity group-hover:opacity-60"
              />
            </span>
          </a>
          <CopyButton label={method.label} value={method.value} />
        </li>
      ))}
    </ul>
  );
}

function CopyButton({ label, value }: { label: string; value: string }) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  async function copy() {
    try {
      await navigator.clipboard.writeText(value);
    } catch {
      return;
    }
    setCopied(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopied(false), 1800);
  }

  return (
    <button
      type="button"
      onClick={copy}
      aria-label={copied ? `${label} copied` : `Copy ${label.toLowerCase()}`}
      className={`flex h-10 shrink-0 items-center gap-2 overflow-hidden rounded-full border border-foreground/20 px-3 text-sm sm:px-4 transition-colors hover:border-foreground/50 ${focusRing}`}
    >
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={copied ? "copied" : "copy"}
          initial={{ y: 16, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -16, opacity: 0 }}
          transition={{ type: "spring", stiffness: 320, damping: 24 }}
          className="flex items-center gap-2"
        >
          {copied ? <Check className="size-4" /> : <Copy className="size-4" />}
          <span className="max-sm:sr-only">{copied ? "Copied" : "Copy"}</span>
        </motion.span>
      </AnimatePresence>
    </button>
  );
}
