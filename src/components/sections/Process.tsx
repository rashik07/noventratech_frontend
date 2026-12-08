"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView } from "framer-motion";
import { Lightbulb, FileText, PenTool, Code2, Bug, Rocket, Wrench } from "lucide-react";
import { SectionHeading, Highlight } from "@/components/ui/SectionHeading";

const steps = [
  { title: "Discovery", description: "Understanding your vision, goals and requirements.", icon: Lightbulb },
  { title: "Planning", description: "Architecting the solution and defining the roadmap.", icon: FileText },
  { title: "Design", description: "Creating intuitive UI/UX and interactive prototypes.", icon: PenTool },
  { title: "Development", description: "Writing clean, scalable and secure code in sprints.", icon: Code2 },
  { title: "Testing", description: "Rigorous QA so every release is stable.", icon: Bug },
  { title: "Deployment", description: "Launching the product safely to production.", icon: Rocket },
  { title: "Maintenance", description: "Ongoing support and feature enhancements.", icon: Wrench },
];

const RADIUS = 42; // % of the diagram box

/** Desktop: steps arranged on a ring, with a pulse travelling around it. */
function CycleDiagram() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "-20%" });
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (!inView || paused) return;
    const id = setInterval(() => setActive((a) => (a + 1) % steps.length), 2800);
    return () => clearInterval(id);
  }, [inView, paused]);

  const ActiveIcon = steps[active].icon;

  return (
    <div ref={ref} className="relative mx-auto aspect-square w-full max-w-[560px]" onMouseLeave={() => setPaused(false)}>
      {/* Ring */}
      <svg aria-hidden viewBox="0 0 100 100" className="absolute inset-0 w-full h-full">
        <defs>
          <linearGradient id="process-ring" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#008080" />
            <stop offset="100%" stopColor="#FF6600" />
          </linearGradient>
        </defs>
        <circle cx="50" cy="50" r={RADIUS} fill="none" stroke="#e2e8f0" strokeWidth="0.4" />
        <circle cx="50" cy="50" r={RADIUS} fill="none" stroke="url(#process-ring)" strokeWidth="0.5" strokeDasharray="1 2.2" opacity="0.6" />
      </svg>

      {/* Travelling pulse */}
      <div aria-hidden className="absolute inset-[8%] ring-travel" style={{ ["--ring-duration" as string]: "14s" }}>
        <span className="absolute left-1/2 -top-1.5 -translate-x-1/2 w-3 h-3 rounded-full bg-[#FF6600] shadow-[0_0_14px_5px_rgba(255,102,0,0.45)]" />
      </div>

      {/* Center card */}
      <div className="absolute inset-[24%] rounded-full bg-white border border-slate-200 shadow-2xl shadow-slate-300/50 flex items-center justify-center text-center p-8">
        <div aria-hidden className="absolute inset-0 rounded-full grid-texture opacity-70" />
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 12, filter: "blur(6px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            exit={{ opacity: 0, y: -12, filter: "blur(6px)" }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="relative"
            aria-live="polite"
          >
            <span className="inline-flex w-14 h-14 rounded-2xl bg-gradient-to-br from-[#008080] to-teal-600 text-white items-center justify-center shadow-lg shadow-teal-700/25 mb-4">
              <ActiveIcon className="w-7 h-7" />
            </span>
            <div className="text-xs font-bold tracking-[0.2em] text-[#FF6600] mb-1">STEP {String(active + 1).padStart(2, "0")}</div>
            <h3 className="text-2xl font-bold text-slate-900 mb-2">{steps[active].title}</h3>
            <p className="text-sm text-slate-600 leading-relaxed max-w-[220px] mx-auto">{steps[active].description}</p>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Nodes */}
      {steps.map((step, i) => {
        const angle = (-90 + (i * 360) / steps.length) * (Math.PI / 180);
        const left = 50 + RADIUS * Math.cos(angle);
        const top = 50 + RADIUS * Math.sin(angle);
        const isActive = i === active;
        return (
          <button
            key={step.title}
            type="button"
            onMouseEnter={() => {
              setPaused(true);
              setActive(i);
            }}
            onFocus={() => {
              setPaused(true);
              setActive(i);
            }}
            onClick={() => setActive(i)}
            aria-label={`Step ${i + 1}: ${step.title}`}
            className="absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center gap-2 group"
            style={{ left: `${left}%`, top: `${top}%` }}
          >
            <span
              className={`relative w-14 h-14 rounded-2xl flex items-center justify-center border-2 transition-all duration-300 ${
                isActive
                  ? "bg-[#FF6600] border-[#FF6600] text-white scale-110 shadow-lg shadow-orange-500/30"
                  : "bg-white border-slate-200 text-[#008080] shadow-md shadow-slate-200/70 group-hover:border-[#008080]/50"
              }`}
            >
              <step.icon className="w-6 h-6" />
            </span>
            <span className={`text-sm font-bold whitespace-nowrap px-2.5 py-0.5 rounded-full bg-white/95 transition-colors ${isActive ? "text-slate-900" : "text-slate-500"}`}>
              {step.title}
            </span>
          </button>
        );
      })}
    </div>
  );
}

/** Mobile: vertical line with a travelling pulse. */
function VerticalSteps() {
  return (
    <ol className="relative ml-6 space-y-6">
      <span aria-hidden className="absolute -left-px top-2 bottom-2 w-0.5 bg-gradient-to-b from-[#008080] to-[#FF6600] opacity-30" />
      <span aria-hidden className="line-travel absolute -left-[5px] w-2.5 h-2.5 rounded-full bg-[#FF6600] shadow-[0_0_10px_3px_rgba(255,102,0,0.45)]" />
      {steps.map((step, i) => (
        <motion.li
          key={step.title}
          className="relative pl-8"
          initial={{ opacity: 0, y: 18, filter: "blur(6px)" }}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: i * 0.04 }}
        >
            <span className="absolute -left-[22px] top-0 w-11 h-11 rounded-xl bg-white border-2 border-slate-100 shadow-md flex items-center justify-center text-[#008080]">
              <step.icon className="w-5 h-5" />
            </span>
            <div className="pt-0.5 pl-3">
              <span className="text-[11px] font-bold tracking-[0.18em] text-[#FF6600]">STEP {String(i + 1).padStart(2, "0")}</span>
              <h3 className="font-bold text-slate-900">{step.title}</h3>
              <p className="text-sm text-slate-600 leading-relaxed">{step.description}</p>
            </div>
        </motion.li>
      ))}
    </ol>
  );
}

export function Process() {
  return (
    <section id="process" className="pt-28 pb-24 relative overflow-hidden">
      <div className="container mx-auto px-4 md:px-8">
        <SectionHeading
          eyebrow="Our process"
          title={<>A proven path from <Highlight>idea to launch</Highlight></>}
          description="An agile methodology that delivers high-quality software on time and within budget, with demos every sprint."
        />
        <div className="hidden lg:block">
          <CycleDiagram />
        </div>
        <div className="lg:hidden max-w-xl mx-auto">
          <VerticalSteps />
        </div>
      </div>
    </section>
  );
}
