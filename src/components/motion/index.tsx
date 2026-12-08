"use client";

import { createContext, useContext, useRef, type ReactNode } from "react";
import {
  MotionConfig,
  motion,
  useInView,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";

/* -------------------------------------------------------------------------- */
/*  Provider: turns on the home-page motion style + respects reduced motion   */
/* -------------------------------------------------------------------------- */

const HomeMotionContext = createContext(false);
export const useHomeMotion = () => useContext(HomeMotionContext);

export function HomeMotionProvider({ children }: { children: ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <HomeMotionContext.Provider value={true}>{children}</HomeMotionContext.Provider>
    </MotionConfig>
  );
}

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

/* -------------------------------------------------------------------------- */
/*  BlurIn: fade + blur + rise when scrolled into view                         */
/* -------------------------------------------------------------------------- */

export function BlurIn({
  children,
  delay = 0,
  className = "",
  y = 18,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  y?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y, filter: "blur(8px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.7, delay, ease: EASE_OUT }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/* -------------------------------------------------------------------------- */
/*  LetterReveal: headline letters blur in one by one                          */
/* -------------------------------------------------------------------------- */

type Segment = { text: string; highlight?: boolean };

const TEAL = [0, 128, 128];
const ORANGE = [255, 102, 0];
const mix = (t: number) =>
  `rgb(${TEAL.map((c, i) => Math.round(c + (ORANGE[i] - c) * t)).join(",")})`;

export function LetterReveal({
  segments,
  className = "",
  delay = 0,
  stagger = 0.022,
  highlightColor,
}: {
  segments: Segment[];
  className?: string;
  delay?: number;
  stagger?: number;
  /** Solid colour for highlighted words. Default: teal-to-orange blend. */
  highlightColor?: string;
}) {
  const highlightLength = segments.filter((s) => s.highlight).reduce((n, s) => n + s.text.length, 0);
  let letterIndex = 0;
  let highlightIndex = 0;
  const label = segments.map((s) => s.text).join("");

  return (
    <h1 className={className} aria-label={label}>
      {segments.map((segment, si) =>
        segment.text.split(/(\s+)/).map((word, wi) => {
          if (/^\s+$/.test(word)) return <span key={`${si}-${wi}`}> </span>;
          return (
            <span key={`${si}-${wi}`} aria-hidden className="inline-block whitespace-nowrap">
              {[...word].map((char, ci) => {
                const i = letterIndex++;
                const color = segment.highlight ? highlightColor ?? mix(highlightIndex++ / Math.max(1, highlightLength - 1)) : undefined;
                return (
                  <motion.span
                    key={ci}
                    className="inline-block"
                    style={color ? { color } : undefined}
                    initial={{ opacity: 0, y: "0.24em", filter: "blur(6px)" }}
                    animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                    transition={{ duration: 0.55, delay: delay + i * stagger, ease: EASE_OUT }}
                  >
                    {char}
                  </motion.span>
                );
              })}
            </span>
          );
        })
      )}
    </h1>
  );
}

/* -------------------------------------------------------------------------- */
/*  DigitRoll: each digit rolls up into place                                  */
/* -------------------------------------------------------------------------- */

export function DigitRoll({ value, className = "" }: { value: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  let digitIndex = 0;

  return (
    <span ref={ref} className={`inline-flex overflow-hidden leading-none ${className}`} aria-label={value}>
      {[...value].map((char, i) => {
        if (!/\d/.test(char)) {
          return (
            <span key={i} aria-hidden className="inline-block">
              {char}
            </span>
          );
        }
        const d = Number(char);
        const order = digitIndex++;
        return (
          <span key={i} aria-hidden className="relative inline-block h-[1em] overflow-hidden">
            <span className="invisible">0</span>
            <motion.span
              className="absolute left-0 top-0 flex flex-col"
              initial={{ y: "0em" }}
              animate={inView ? { y: `${-d}em` } : { y: "0em" }}
              transition={{ duration: 1.2 + order * 0.15, ease: EASE_OUT }}
            >
              {Array.from({ length: 10 }, (_, n) => (
                <span key={n} className="h-[1em] leading-none">
                  {n}
                </span>
              ))}
            </motion.span>
          </span>
        );
      })}
    </span>
  );
}

/* -------------------------------------------------------------------------- */
/*  Marquee: endless row that pauses on hover                                  */
/* -------------------------------------------------------------------------- */

export function Marquee({
  children,
  reverse = false,
  duration = 40,
  className = "",
}: {
  children: ReactNode;
  reverse?: boolean;
  duration?: number;
  className?: string;
}) {
  return (
    <div
      className={`marquee relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,#000_8%,#000_92%,transparent)] ${className}`}
    >
      <div
        className="marquee-track flex w-max gap-5 py-2"
        data-reverse={reverse}
        style={{ ["--marquee-duration" as string]: `${duration}s` }}
      >
        <div className="flex shrink-0 gap-5">{children}</div>
        <div className="flex shrink-0 gap-5" aria-hidden>
          {children}
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  FocusWords: words sharpen from blurred as the block scrolls into focus     */
/* -------------------------------------------------------------------------- */

function FocusWord({ word, progress, range }: { word: string; progress: MotionValue<number>; range: [number, number] }) {
  const opacity = useTransform(progress, range, [0.18, 1]);
  const blur = useTransform(progress, range, [4, 0]);
  const filter = useTransform(blur, (b) => `blur(${b}px)`);
  return (
    <motion.span style={{ opacity, filter }} className="inline-block">
      {word}&nbsp;
    </motion.span>
  );
}

export function FocusWords({ text, className = "" }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 90%", "start 40%"] });
  const words = text.split(" ");

  return (
    <p ref={ref} className={className} aria-label={text}>
      <span aria-hidden>
        {words.map((w, i) => (
          <FocusWord key={i} word={w} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]} />
        ))}
      </span>
    </p>
  );
}

/* -------------------------------------------------------------------------- */
/*  StackSection: rounded top that overlaps the section above, card-stack style */
/* -------------------------------------------------------------------------- */

export function StackSection({ children, className = "bg-white" }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={`relative -mt-10 rounded-t-[2rem] sm:rounded-t-[2.5rem] overflow-clip shadow-[0_-24px_48px_-28px_rgba(15,23,42,0.18)] ${className}`}
    >
      {children}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  TiltCard: subtle 3D tilt that follows the pointer                          */
/* -------------------------------------------------------------------------- */

export function TiltCard({ children, className = "", max = 6 }: { children: ReactNode; className?: string; max?: number }) {
  const rx = useSpring(0, { stiffness: 200, damping: 20 });
  const ry = useSpring(0, { stiffness: 200, damping: 20 });

  return (
    <motion.div
      className={className}
      style={{ rotateX: rx, rotateY: ry, transformPerspective: 1000 }}
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse") return;
        const r = e.currentTarget.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width - 0.5;
        const py = (e.clientY - r.top) / r.height - 0.5;
        ry.set(px * max * 2);
        rx.set(-py * max * 2);
      }}
      onPointerLeave={() => {
        rx.set(0);
        ry.set(0);
      }}
    >
      {children}
    </motion.div>
  );
}
