"use client";

import { useEffect, useRef } from "react";
import {
  motion,
  useAnimationFrame,
  useInView,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";
import { site } from "@/lib/site";

// The figure is cut out of its photo, so it sits straight on the page colour in
// both themes. The hat and chrome face are stacked on top and carry the
// liquid-chrome ripple and the cursor's shine.
const FIGURE_SRC = "/hero/noir-figure.webp";
// On desktop the suit runs solid black off the bottom of the screen. On mobile
// the figure ends above the intro text, so it fades out there instead.
const MOBILE_FADE = "max-md:[mask-image:linear-gradient(to_bottom,black_80%,transparent)]";
const MOBILE_SHADOW_FADE = "max-md:[mask-image:linear-gradient(to_bottom,black_66%,transparent_82%)]";
const HEAD_SRC = "/hero/noir-head.webp";

// Where the chrome face sits inside the image, as fractions of its box.
const FACE_CENTER = { x: 0.47, y: 0.52 };
const FACE_MASK =
  "radial-gradient(ellipse 22% 25% at 47% 52%, black 55%, transparent 100%)";

// Liquid-chrome ripple strength (px of displacement) at rest, near the face, and at most.
const RIPPLE_REST = 1.5;
const RIPPLE_NEAR = 9;
const RIPPLE_MAX = 15;

const ease = [0.16, 1, 0.3, 1] as const;

const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring";

// Both image layers share the same box, entrance and tilt so they stay
// pixel-aligned while they tilt.
function FigureLayer({
  z,
  tilt,
  reduceMotion,
  children,
  figureRef,
}: {
  z: string;
  tilt: { rotateX: MotionValue<number>; rotateY: MotionValue<number>; x: MotionValue<number> };
  reduceMotion: boolean | null;
  children: React.ReactNode;
  figureRef?: React.Ref<HTMLDivElement>;
}) {
  return (
    <div
      className={`pointer-events-none absolute inset-x-0 bottom-[38svh] flex justify-center md:bottom-0 ${z}`}
    >
      <motion.div
        initial={reduceMotion ? false : { opacity: 0, y: 60, scale: 1.04 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 1.6, ease, delay: 0.2 }}
        className="[perspective:1100px]"
      >
        <motion.div
          ref={figureRef}
          style={reduceMotion ? undefined : tilt}
          className="relative aspect-square w-[min(104vw,42svh)] md:w-[min(92svh,62rem)]"
        >
          {children}
        </motion.div>
      </motion.div>
    </div>
  );
}

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const figureRef = useRef<HTMLDivElement>(null);
  const displaceRef = useRef<SVGFEDisplacementMapElement>(null);
  const turbulenceRef = useRef<SVGFETurbulenceElement>(null);
  const reduceMotion = useReducedMotion();

  // Pointer position across the hero, normalised to -1..1.
  const px = useMotionValue(0);
  const py = useMotionValue(0);

  const spring = { stiffness: 90, damping: 20, mass: 0.7 };
  const sx = useSpring(px, spring);
  const sy = useSpring(py, spring);

  const tilt = {
    rotateY: useTransform(sx, [-1, 1], [-12, 12]),
    rotateX: useTransform(sy, [-1, 1], [8, -8]),
    x: useTransform(sx, [-1, 1], [-18, 18]),
  };
  const wordX = useTransform(sx, [-1, 1], [36, -36]);
  const wordY = useTransform(sy, [-1, 1], [14, -14]);
  // "Juveg" sits nearer the viewer than "Code by", so it travels further.
  const nameX = useTransform(sx, [-1, 1], [58, -58]);
  const nameY = useTransform(sy, [-1, 1], [22, -22]);
  const shineX = useTransform(sx, [-1, 1], [18, 82]);
  const shineY = useTransform(sy, [-1, 1], [20, 78]);
  // In light mode the cursor acts as a light source, so the figure's shadow falls away from it.
  const shadowX = useTransform(sx, [-1, 1], [46, -46]);
  const shadowY = useTransform(sy, [-1, 1], [30, -6]);
  const shine = useMotionTemplate`radial-gradient(circle at ${shineX}% ${shineY}%, rgba(255,255,255,0.85), rgba(255,255,255,0) 34%)`;

  const pointer = useRef({ x: 0, y: 0, active: false, speed: 0 });
  const coarse = useRef(false);
  const ripple = useRef(RIPPLE_REST);
  // Phone tilt (where the browser shares it without a permission prompt).
  const orientation = useRef<{ x: number; y: number; at: number; base?: number }>({ x: 0, y: 0, at: 0 });
  // Nothing animates while the hero is scrolled out of view.
  const inView = useInView(sectionRef, { margin: "0px 0px -10% 0px" });

  useEffect(() => {
    coarse.current = window.matchMedia("(pointer: coarse)").matches;
    if (!coarse.current) return;
    const onTilt = (e: DeviceOrientationEvent) => {
      if (e.gamma == null || e.beta == null) return;
      const o = orientation.current;
      o.base ??= e.beta;
      o.x = Math.max(-1, Math.min(1, e.gamma / 30));
      o.y = Math.max(-1, Math.min(1, (e.beta - o.base) / 30));
      o.at = performance.now();
    };
    window.addEventListener("deviceorientation", onTilt);
    return () => window.removeEventListener("deviceorientation", onTilt);
  }, []);

  function handlePointerMove(e: React.PointerEvent<HTMLElement>) {
    if (e.pointerType !== "mouse" && e.pointerType !== "pen") return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const p = pointer.current;
    p.speed = Math.min(1, p.speed + Math.hypot(e.movementX, e.movementY) / 220);
    p.x = e.clientX;
    p.y = e.clientY;
    p.active = true;
    px.set((x / rect.width) * 2 - 1);
    py.set((y / rect.height) * 2 - 1);
  }

  function handlePointerLeave() {
    pointer.current.active = false;
    px.set(0);
    py.set(0);
  }

  useAnimationFrame((t) => {
    if (reduceMotion) {
      displaceRef.current?.setAttribute("scale", "0");
      return;
    }
    if (!inView) return;

    // No mouse on touch screens: follow the phone's tilt, or drift on its own.
    // The ripple filter is skipped there (it's hidden in CSS) to keep scrolling smooth.
    if (coarse.current) {
      const o = orientation.current;
      const tilting = performance.now() - o.at < 1000;
      px.set(tilting ? o.x : Math.sin(t / 2600) * 0.35);
      py.set(tilting ? o.y : Math.sin(t / 3700) * 0.25);
      return;
    }

    // The chrome turns liquid as the cursor nears the face, and with how fast it moves.
    const p = pointer.current;
    let target = RIPPLE_REST;
    const fig = figureRef.current?.getBoundingClientRect();
    if (p.active && fig) {
      const fx = fig.left + fig.width * FACE_CENTER.x;
      const fy = fig.top + fig.height * FACE_CENTER.y;
      const dist = Math.hypot(p.x - fx, p.y - fy) / fig.width;
      const near = Math.max(0, 1 - dist / 0.45);
      target += near * near * (RIPPLE_NEAR - RIPPLE_REST) + p.speed * 8;
    }
    p.speed *= 0.93;
    ripple.current += (Math.min(RIPPLE_MAX, target) - ripple.current) * 0.07;

    displaceRef.current?.setAttribute("scale", ripple.current.toFixed(2));
    turbulenceRef.current?.setAttribute(
      "baseFrequency",
      `${(0.006 + Math.sin(t / 1700) * 0.0012).toFixed(5)} ${(0.012 + Math.sin(t / 2300) * 0.0025).toFixed(5)}`,
    );
  });

  const enter = (delay: number) =>
    reduceMotion
      ? {}
      : {
          initial: { y: "105%" },
          animate: { y: "0%" },
          transition: { duration: 1.1, ease, delay },
        };

  const word =
    "block pb-[0.2em] bg-[linear-gradient(180deg,var(--word-top)_12%,var(--word-bottom)_78%)] bg-clip-text text-transparent";

  return (
    <section
      id="top"
      ref={sectionRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative isolate h-svh min-h-[40rem] overflow-hidden bg-background text-foreground"
    >
      <svg aria-hidden className="absolute size-0">
        <filter
          id="liquid-chrome"
          x="-10%"
          y="-10%"
          width="120%"
          height="120%"
          colorInterpolationFilters="sRGB"
        >
          <feTurbulence
            ref={turbulenceRef}
            type="fractalNoise"
            baseFrequency="0.006 0.012"
            numOctaves={1}
            seed={11}
            result="noise"
          />
          <feDisplacementMap
            ref={displaceRef}
            in="SourceGraphic"
            in2="noise"
            scale={RIPPLE_REST}
            xChannelSelector="R"
            yChannelSelector="G"
          />
        </filter>
      </svg>

      {/* Backdrop: the cut-out figure, plus a soft shadow in light mode */}
      <FigureLayer z="z-0" tilt={tilt} reduceMotion={reduceMotion}>
        <motion.div
          aria-hidden
          style={reduceMotion ? undefined : { x: shadowX, y: shadowY }}
          className={`absolute -inset-[12%] dark:hidden ${MOBILE_SHADOW_FADE}`}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={FIGURE_SRC}
            alt=""
            draggable={false}
            className="absolute inset-[9.68%] size-[80.64%] opacity-30 blur-[22px] brightness-0"
          />
        </motion.div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={FIGURE_SRC}
          alt=""
          draggable={false}
          className={`absolute inset-0 size-full ${MOBILE_FADE}`}
        />
      </FigureLayer>

      {/* Front: hat and chrome face, catching a light that follows the cursor */}
      <FigureLayer z="z-20" tilt={tilt} reduceMotion={reduceMotion} figureRef={figureRef}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={HEAD_SRC}
          alt="A faceless figure in a black fedora and suit, its face cast in liquid chrome"
          draggable={false}
          className="absolute inset-0 size-full"
        />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={HEAD_SRC}
          alt=""
          draggable={false}
          style={{ maskImage: FACE_MASK }}
          className="absolute inset-0 size-full [filter:url(#liquid-chrome)] pointer-coarse:hidden"
        />
        <motion.div
          aria-hidden
          style={{ backgroundImage: shine }}
          className="absolute inset-0 opacity-70 mix-blend-overlay [mask-image:url(/hero/noir-head.webp)] [mask-size:100%_100%]"
        />
      </FigureLayer>

      {/* The name is split across the frame: "Code by" beside the hat brim, "Juveg"
          beside the face (below the figure on mobile). Both sit in front of the figure, in clear space, and
          drift at different depths as it tilts. */}
      <h1
        aria-label={`Code by ${site.name}`}
        className="pointer-events-none absolute inset-0 z-30 font-display leading-[0.9] font-extrabold tracking-[-0.01em] select-none"
      >
        <motion.span
          style={reduceMotion ? undefined : { x: wordX, y: wordY }}
          className="absolute top-[10svh] left-5 block overflow-hidden text-[15vw] md:top-[16svh] md:left-10 md:text-[6vw]"
        >
          <motion.span className={word} {...enter(0.5)}>
            Code by
          </motion.span>
        </motion.span>
        <motion.span
          style={reduceMotion ? undefined : { x: nameX, y: nameY }}
          className="absolute top-[44svh] right-[4vw] hidden overflow-hidden text-[9.5vw] md:block"
        >
          <motion.span className={word} {...enter(0.68)}>
            {site.name}
          </motion.span>
        </motion.span>
      </h1>

      <div className="absolute inset-x-0 bottom-0 z-30 flex flex-col items-start px-5 pb-[max(1.75rem,env(safe-area-inset-bottom))] md:px-10 md:pb-12">
        {/* On phones "Juveg" sits in this stack, directly above the intro, so it
            can't overlap it on any screen height. Hidden from screen readers:
            the h1 already reads "Code by Juveg". */}
        <motion.span
          aria-hidden
          style={reduceMotion ? undefined : { x: nameX }}
          className="mb-4 block self-end overflow-hidden font-display text-[19vw] leading-[0.9] font-extrabold tracking-[-0.01em] select-none md:hidden"
        >
          <motion.span className={word} {...enter(0.68)}>
            {site.name}
          </motion.span>
        </motion.span>
        <motion.div
          initial={reduceMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.9, delay: 1.3 }}
          className="flex flex-col items-start gap-5 md:gap-6"
        >
          <p className="max-w-[34ch] text-lg leading-snug text-pretty text-muted-foreground md:text-xl">
            <span className="block text-foreground">
              {site.fullName}, {site.role.toLowerCase()}.
            </span>
            {site.intro}
          </p>
          <div className="flex items-center gap-6">
            <a
              href="#work"
              className={`rounded-full bg-primary px-6 py-3 font-medium text-primary-foreground transition-transform hover:-translate-y-0.5 ${focusRing}`}
            >
              See my work
            </a>
            <a
              href="#contact"
              className={`rounded-sm font-medium underline decoration-foreground/30 underline-offset-[6px] transition-colors hover:decoration-foreground ${focusRing}`}
            >
              Get in touch
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
