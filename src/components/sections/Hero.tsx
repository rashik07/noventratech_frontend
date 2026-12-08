"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Code2,
  Users,
  FolderKanban,
  Sparkles,
  ShieldCheck,
  Zap,
  CheckCircle2,
  Terminal,
  Activity,
  Layers,
  Star,
  // ExternalLink,
} from "lucide-react";
import Link from "next/link";
import { StructureFlowCollection } from "../StructureFlowCollection";
import { DigitRoll, LetterReveal } from "@/components/motion";

export function Hero() {
  const [activeTab, setActiveTab] = useState<"arch" | "code" | "metrics">("arch");

  const benefits = [
    "Enterprise-Grade Scalability",
    "Agile 2-Week Sprints",
    "End-to-End Delivery",
  ];

  const enter = (delay: number) => ({
    initial: { opacity: 0, y: 14, filter: "blur(6px)" },
    animate: { opacity: 1, y: 0, filter: "blur(0px)" },
    transition: { duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] as const },
  });

  return (
    <section className="relative overflow-hidden pt-32 sm:pt-40 pb-28 bg-white">
      {/* Soft brand glows (light) */}
      <div
        aria-hidden
        className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_60%_45%_at_15%_0%,rgba(0,128,128,0.12),transparent_70%),radial-gradient(ellipse_55%_40%_at_90%_10%,rgba(255,102,0,0.10),transparent_70%),linear-gradient(to_bottom,#f8fafc,#ffffff_60%)]"
      />
      {/* Grid texture */}
      <div aria-hidden className="absolute inset-0 pointer-events-none grid-texture" />

      {/* Orbital sphere */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none overflow-hidden opacity-25 lg:opacity-50 [mask-image:radial-gradient(ellipse_at_center,black_45%,transparent_85%)]"
      >
        <StructureFlowCollection variant="orbital-sphere" particleOpacity={0.7} orbitOpacity={0.35} haloOpacity={0.25} />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Centered copy */}
        <div className="max-w-4xl mx-auto text-center flex flex-col items-center">
          <motion.div
            {...enter(0)}
            className="inline-flex items-center space-x-2.5 px-4 py-2 rounded-full bg-white/90 backdrop-blur-md border border-slate-200/90 shadow-sm mb-7"
          >
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#008080] opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#008080]"></span>
            </span>
            <span className="text-xs sm:text-sm font-semibold text-slate-800 tracking-wide flex items-center gap-1.5">
              Next-Gen Software & Digital Engineering Agency
              <Sparkles className="w-3.5 h-3.5 text-[#FF6600]" />
            </span>
          </motion.div>

          <LetterReveal
            delay={0.15}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-slate-900 leading-[1.06] mb-7"
            segments={[
              { text: "Transforming Bold Ideas Into " },
              { text: "High-Impact", highlight: true },
              { text: " Digital Solutions" },
            ]}
          />

          <motion.p {...enter(0.7)} className="text-base sm:text-lg md:text-xl text-slate-600 mb-8 max-w-2xl leading-relaxed">
            We engineer scalable SaaS platforms, mission-critical custom web systems, mobile apps, and AI-powered workflows. From MVP to enterprise scale, we build software that accelerates growth.
          </motion.p>

          <motion.div {...enter(0.8)} className="flex flex-wrap items-center justify-center gap-y-2 gap-x-6 mb-9 text-sm font-medium text-slate-700">
            {benefits.map((benefit) => (
              <div key={benefit} className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-[#008080] shrink-0" />
                <span>{benefit}</span>
              </div>
            ))}
          </motion.div>

          <motion.div {...enter(0.9)} className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-4 w-full sm:w-auto">
            <Link
              href="/#contact"
              className="group relative inline-flex items-center justify-center px-8 py-4 rounded-full bg-gradient-to-r from-[#FF6600] to-[#e65c00] text-white font-semibold text-base transition-all duration-300 shadow-[0_8px_25px_-5px_rgba(255,102,0,0.45)] hover:shadow-[0_12px_30px_-5px_rgba(255,102,0,0.6)] hover:-translate-y-0.5"
            >
              <span>Book Free Consultation</span>
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1.5 transition-transform duration-200" />
            </Link>
            <Link
              href="/#case-study"
              className="inline-flex items-center justify-center px-7 py-4 rounded-full bg-white/90 border border-slate-200/90 text-slate-800 font-semibold text-base transition-all duration-200 shadow-sm hover:border-[#008080]/40 hover:shadow-md hover:-translate-y-0.5"
            >
              <Layers className="mr-2 w-4 h-4 text-[#008080]" />
              <span>Explore Portfolio</span>
            </Link>
          </motion.div>
        </div>

        {/* Artwork: connector lines + product mockup */}
        <div className="relative mt-20">
          <svg
            aria-hidden
            viewBox="0 0 1200 260"
            preserveAspectRatio="none"
            className="hidden md:block absolute -top-20 left-0 w-full h-[260px] pointer-events-none"
          >
            <path pathLength={1} className="draw-line" style={{ animationDelay: "1.1s" }} d="M600 0 C 600 90, 220 70, 140 230" fill="none" stroke="#008080" strokeOpacity="0.35" strokeWidth="1.5" />
            <path pathLength={1} className="draw-line" style={{ animationDelay: "1.25s" }} d="M600 0 C 600 90, 980 70, 1060 230" fill="none" stroke="#FF6600" strokeOpacity="0.35" strokeWidth="1.5" />
            <path pathLength={1} className="draw-line" style={{ animationDelay: "1.4s" }} d="M600 0 L 600 80" fill="none" stroke="#008080" strokeOpacity="0.3" strokeWidth="1.5" />
            <circle cx="140" cy="230" r="4" fill="#008080" className="draw-line" style={{ animationDelay: "2s" }} />
            <circle cx="1060" cy="230" r="4" fill="#FF6600" className="draw-line" style={{ animationDelay: "2s" }} />
          </svg>

            <motion.div
              initial={{ opacity: 0, y: 60, scale: 0.96, filter: "blur(10px)" }}
              animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
              transition={{ duration: 1, delay: 0.9, ease: [0.22, 1, 0.36, 1] }}
              className="relative mx-auto w-full max-w-3xl text-left"
            >
              {/* Glow Backdrop */}
              <div className="absolute -inset-1.5 bg-gradient-to-r from-[#008080]/30 to-[#FF6600]/30 rounded-3xl blur-2xl opacity-60 group-hover:opacity-100 transition duration-1000"></div>

              {/* Main Window Container */}
              <div className="relative bg-slate-950/95 backdrop-blur-xl rounded-2xl border border-slate-800 shadow-2xl overflow-hidden text-slate-200">
                {/* Window Bar */}
                <div className="flex items-center justify-between px-4 py-3 bg-slate-900/90 border-b border-slate-800/80">
                  <div className="flex items-center space-x-2">
                    <span className="w-3 h-3 rounded-full bg-red-500/80 inline-block"></span>
                    <span className="w-3 h-3 rounded-full bg-yellow-500/80 inline-block"></span>
                    <span className="w-3 h-3 rounded-full bg-emerald-500/80 inline-block"></span>
                    <span className="text-xs text-slate-400 font-mono ml-2 flex items-center gap-1">
                      <Terminal className="w-3 h-3 text-[#008080]" /> noventra.engine.ts
                    </span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <button
                      onClick={() => setActiveTab("arch")}
                      className={`text-[11px] font-medium px-2 py-1 rounded transition-colors ${
                        activeTab === "arch"
                          ? "bg-[#008080] text-white"
                          : "text-slate-400 hover:text-white"
                      }`}
                    >
                      System
                    </button>
                    <button
                      onClick={() => setActiveTab("code")}
                      className={`text-[11px] font-medium px-2 py-1 rounded transition-colors ${
                        activeTab === "code"
                          ? "bg-[#008080] text-white"
                          : "text-slate-400 hover:text-white"
                      }`}
                    >
                      Code
                    </button>
                    <button
                      onClick={() => setActiveTab("metrics")}
                      className={`text-[11px] font-medium px-2 py-1 rounded transition-colors ${
                        activeTab === "metrics"
                          ? "bg-[#008080] text-white"
                          : "text-slate-400 hover:text-white"
                      }`}
                    >
                      Metrics
                    </button>
                  </div>
                </div>

                {/* Window Body */}
                <div className="p-5 min-h-[300px]">
                  {activeTab === "arch" && (
                    <motion.div
                      key="arch"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3 }}
                      className="space-y-4"
                    >
                      {/* Architecture Blocks */}
                      <div className="flex items-center justify-between p-3 rounded-xl bg-slate-900/80 border border-slate-800/80">
                        <div className="flex items-center space-x-3">
                          <div className="w-9 h-9 rounded-lg bg-[#008080]/20 flex items-center justify-center text-[#008080]">
                            <Zap className="w-5 h-5" />
                          </div>
                          <div>
                            <div className="text-xs font-semibold text-slate-100">
                              Next.js 15 & Cloud Native
                            </div>
                            <div className="text-[11px] text-slate-400">
                              Sub-second edge rendering
                            </div>
                          </div>
                        </div>
                        <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                          Active 99.99%
                        </span>
                      </div>

                      <div className="flex items-center justify-between p-3 rounded-xl bg-slate-900/80 border border-slate-800/80">
                        <div className="flex items-center space-x-3">
                          <div className="w-9 h-9 rounded-lg bg-[#FF6600]/20 flex items-center justify-center text-[#FF6600]">
                            <ShieldCheck className="w-5 h-5" />
                          </div>
                          <div>
                            <div className="text-xs font-semibold text-slate-100">
                              Zero-Trust Security Core
                            </div>
                            <div className="text-[11px] text-slate-400">
                              OWASP compliant & encrypted
                            </div>
                          </div>
                        </div>
                        <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-[#FF6600]/10 text-[#FF6600] border border-[#FF6600]/20">
                          Verified
                        </span>
                      </div>

                      <div className="flex items-center justify-between p-3 rounded-xl bg-slate-900/80 border border-slate-800/80">
                        <div className="flex items-center space-x-3">
                          <div className="w-9 h-9 rounded-lg bg-amber-500/20 flex items-center justify-center text-amber-400">
                            <Activity className="w-5 h-5" />
                          </div>
                          <div>
                            <div className="text-xs font-semibold text-slate-100">
                              Real-Time AI & Data Sync
                            </div>
                            <div className="text-[11px] text-slate-400">
                              Automated business logic
                            </div>
                          </div>
                        </div>
                        <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-amber-500/10 text-amber-400 border border-amber-500/20">
                          Synced
                        </span>
                      </div>
                    </motion.div>
                  )}

                  {activeTab === "code" && (
                    <motion.div
                      key="code"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3 }}
                      className="font-mono text-xs leading-relaxed text-slate-300 space-y-1.5"
                    >
                      <p className="text-slate-500">{"// Initialize Noventra High-Scale Core"}</p>
                      <p>
                        <span className="text-purple-400">import</span> &#123;{" "}
                        <span className="text-teal-400">NoventraStack</span> &#125;{" "}
                        <span className="text-purple-400">from</span>{" "}
                        <span className="text-emerald-400">&quot;@noventra/core&quot;</span>;
                      </p>
                      <p className="pt-2">
                        <span className="text-blue-400">const</span>{" "}
                        <span className="text-yellow-300">project</span> ={" "}
                        <span className="text-purple-400">await</span>{" "}
                        <span className="text-teal-400">NoventraStack</span>.
                        <span className="text-blue-300">deploy</span>(&#123;
                      </p>
                      <p className="pl-4">
                        <span className="text-slate-400">client:</span>{" "}
                        <span className="text-emerald-400">&quot;Global Enterprise&quot;</span>,
                      </p>
                      <p className="pl-4">
                        <span className="text-slate-400">architecture:</span>{" "}
                        <span className="text-emerald-400">&quot;Microservices + AI&quot;</span>,
                      </p>
                      <p className="pl-4">
                        <span className="text-slate-400">velocity:</span>{" "}
                        <span className="text-[#FF6600]">&quot;2x Market Speed&quot;</span>,
                      </p>
                      <p className="pl-4">
                        <span className="text-slate-400">slaGuarantee:</span>{" "}
                        <span className="text-emerald-400">&quot;99.99% Uptime&quot;</span>,
                      </p>
                      <p>&#125;);</p>
                      <p className="pt-2 text-emerald-400 font-semibold">
                        ✔ Status: Production Ready & Scaled
                      </p>
                    </motion.div>
                  )}

                  {activeTab === "metrics" && (
                    <motion.div
                      key="metrics"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3 }}
                      className="grid grid-cols-2 gap-3"
                    >
                      <div className="p-3 bg-slate-900 rounded-xl border border-slate-800">
                        <div className="text-[11px] text-slate-400">Lighthouse Score</div>
                        <div className="text-xl font-bold text-emerald-400 mt-1">100 / 100</div>
                        <div className="text-[10px] text-slate-500 mt-0.5">Top-tier Core Web Vitals</div>
                      </div>
                      <div className="p-3 bg-slate-900 rounded-xl border border-slate-800">
                        <div className="text-[11px] text-slate-400">Avg. Response Time</div>
                        <div className="text-xl font-bold text-[#008080] mt-1">18ms</div>
                        <div className="text-[10px] text-slate-500 mt-0.5">Edge CDN Cached</div>
                      </div>
                      <div className="p-3 bg-slate-900 rounded-xl border border-slate-800">
                        <div className="text-[11px] text-slate-400">Test Coverage</div>
                        <div className="text-xl font-bold text-[#FF6600] mt-1">96.8%</div>
                        <div className="text-[10px] text-slate-500 mt-0.5">Automated CI/CD suite</div>
                      </div>
                      <div className="p-3 bg-slate-900 rounded-xl border border-slate-800">
                        <div className="text-[11px] text-slate-400">Deploy Frequency</div>
                        <div className="text-xl font-bold text-amber-400 mt-1">Daily</div>
                        <div className="text-[10px] text-slate-500 mt-0.5">Zero-downtime releases</div>
                      </div>
                    </motion.div>
                  )}
                </div>

                {/* Footer Status Strip */}
                <div className="px-4 py-2.5 bg-slate-900/90 border-t border-slate-800 flex items-center justify-between text-[11px] text-slate-400">
                  <div className="flex items-center space-x-2">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                    <span>All Systems Operational</span>
                  </div>
                  <span className="font-mono text-slate-500">v3.4.0-stable</span>
                </div>
              </div>

              {/* Floating Satellite Badges */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                className="absolute -top-6 -right-4 lg:-right-28 hidden sm:flex items-center space-x-2 bg-white/95 backdrop-blur-md px-4 py-2.5 rounded-2xl shadow-xl border border-slate-200 text-xs font-semibold text-slate-800"
              >
                <span className="p-1.5 rounded-lg bg-[#008080]/15 text-[#008080]">
                  <Zap className="w-4 h-4" />
                </span>
                <div>
                  <div className="text-slate-900 font-bold">Ultra Fast Speed</div>
                  <div className="text-[10px] text-slate-500">99+ Performance Index</div>
                </div>
              </motion.div>

              <motion.div
                animate={{ y: [0, 8, 0] }}
                transition={{ repeat: Infinity, duration: 5, ease: "easeInOut", delay: 1 }}
                className="absolute -bottom-6 -left-4 lg:-left-28 hidden sm:flex items-center space-x-2 bg-white/95 backdrop-blur-md px-4 py-2.5 rounded-2xl shadow-xl border border-slate-200 text-xs font-semibold text-slate-800"
              >
                <span className="p-1.5 rounded-lg bg-[#FF6600]/15 text-[#FF6600]">
                  <ShieldCheck className="w-4 h-4" />
                </span>
                <div>
                  <div className="text-slate-900 font-bold">Enterprise Grade</div>
                  <div className="text-[10px] text-slate-500">ISO & OWASP Compliant</div>
                </div>
              </motion.div>
            </motion.div>
        </div>
      </div>
    </section>
  );
}

/** Key numbers, shown as a strip directly under the hero. */
export function HeroStats() {
  const stats = [
    {
      label: "Projects Delivered",
      value: "250+",
      sub: "Across 15+ countries",
      icon: FolderKanban,
      color: "text-[#008080]",
      bg: "bg-[#008080]/10",
    },
    {
      label: "Client Satisfaction",
      value: "99.4%",
      sub: "5-Star average rating",
      icon: Star,
      color: "text-[#FF6600]",
      bg: "bg-[#FF6600]/10",
    },
    {
      label: "Happy Clients",
      value: "120+",
      sub: "Startups to Enterprises",
      icon: Users,
      color: "text-[#008080]",
      bg: "bg-[#008080]/10",
    },
    {
      label: "Senior Engineers",
      value: "45+",
      sub: "Full-stack & AI experts",
      icon: Code2,
      color: "text-[#FF6600]",
      bg: "bg-[#FF6600]/10",
    },
  ];

  return (
    <section aria-label="NoventraTech in numbers" className="relative z-10 pt-4">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-slate-200/80 rounded-2xl overflow-hidden border border-slate-200/80">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
              className="flex items-center gap-4 bg-white px-4 sm:px-6 py-7"
            >
              <div className={`hidden sm:flex w-12 h-12 shrink-0 rounded-xl ${stat.bg} ${stat.color} items-center justify-center`}>
                <stat.icon className="w-6 h-6" />
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight leading-none"><DigitRoll value={stat.value} /></div>
                <div className="text-sm font-bold text-slate-800 mt-1.5">{stat.label}</div>
                <div className="text-xs text-slate-500 mt-0.5">{stat.sub}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
