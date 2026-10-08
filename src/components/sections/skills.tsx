"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import { RiseIn } from "@/components/rise-in";
import { skills } from "@/lib/site";

export function Skills() {
  // Like the work list, the group being looked at stays lit while the others dim.
  const [active, setActive] = useState<number | null>(null);

  return (
    <section id="skills" className="px-5 py-28 md:px-10 md:py-40">
      <div className="mb-12 flex flex-wrap items-end justify-between gap-x-10 gap-y-4 md:mb-20">
        <h2 className="font-display text-[14vw] leading-[0.9] font-extrabold tracking-[-0.01em] md:text-[7vw]">
          <RiseIn>Skills</RiseIn>
        </h2>
        <p className="text-muted-foreground md:text-lg">Front end, back end and everything in between</p>
      </div>

      <div className="grid gap-14 md:grid-cols-3 md:gap-10" onPointerLeave={() => setActive(null)}>
        {skills.map((group, i) => (
          <div
            key={group.area}
            onPointerEnter={() => setActive(i)}
            className={cn(
              "transition-opacity duration-300",
              active !== null && active !== i && "md:opacity-35",
            )}
          >
            <h3 className="font-display text-3xl font-bold tracking-[-0.01em] md:text-4xl">{group.area}</h3>
            <p className="mt-3 mb-8 max-w-[32ch] text-muted-foreground">{group.note}</p>
            <ul className="border-t border-foreground/15">
              {group.items.map((item) => (
                <li key={item} className="group border-b border-foreground/15 py-3.5 text-lg md:text-xl">
                  <span className="inline-block transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-2">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
