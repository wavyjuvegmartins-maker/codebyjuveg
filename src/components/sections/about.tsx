"use client";

import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "motion/react";
import { about } from "@/lib/site";
import { RiseIn } from "@/components/rise-in";

const words = about.statement.split(" ");

export function About() {
  const statementRef = useRef<HTMLParagraphElement>(null);
  const reduceMotion = useReducedMotion();
  // The statement lights up word by word as it scrolls through the viewport.
  const { scrollYProgress } = useScroll({
    target: statementRef,
    offset: ["start 0.85", "end 0.5"],
  });

  return (
    <section
      id="about"
      className="grid gap-12 px-5 py-28 md:grid-cols-[minmax(0,1fr)_minmax(0,2.2fr)] md:gap-10 md:px-10 md:py-40"
    >
      <h2 className="font-display text-[14vw] leading-[0.9] font-extrabold tracking-[-0.01em] md:text-[7vw]">
        <RiseIn>About</RiseIn>
      </h2>

      <div>
        <p
          ref={statementRef}
          className="max-w-[26ch] font-display text-3xl leading-[1.1] font-semibold tracking-[-0.01em] md:text-[3.6vw]"
        >
          {reduceMotion
            ? about.statement
            : words.map((word, i) => (
                <Word key={i} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]}>
                  {word}
                </Word>
              ))}
        </p>

        <div className="mt-16 max-w-xl md:mt-24">
          <List title="How I work" items={about.howIWork} />
        </div>
      </div>
    </section>
  );
}

function Word({
  children,
  progress,
  range,
}: {
  children: string;
  progress: MotionValue<number>;
  range: [number, number];
}) {
  const opacity = useTransform(progress, range, [0.15, 1]);
  return (
    <>
      <motion.span style={{ opacity }} className="whitespace-nowrap">
        {children}
      </motion.span>{" "}
    </>
  );
}

function List({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <h3 className="mb-4 text-sm text-muted-foreground">{title}</h3>
      <ul className="border-t border-foreground/15">
        {items.map((item) => (
          <li key={item} className="border-b border-foreground/15 py-3 text-lg md:text-xl">
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}
