"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence, useInView, useMotionValueEvent, useScroll } from "framer-motion";
import {
  ArrowRight,
  BarChart3,
  Boxes,
  Briefcase,
  Building2,
  Check,
  CheckCircle2,
  Clock,
  Coins,
  Database,
  FileSpreadsheet,
  Globe,
  GraduationCap,
  Headphones,
  Minus,
  PackageCheck,
  Quote,
  Receipt,
  Repeat,
  Rocket,
  ScanBarcode,
  Settings2,
  ShieldCheck,
  ShoppingCart,
  Sparkles,
  Store,
  Target,
  TriangleAlert,
  Truck,
  Unplug,
  UserCog,
  Users,
  Wallet,
  X,
  type LucideIcon,
} from "lucide-react";
import {
  BlurIn,
  DigitRoll,
  FocusWords,
  HomeMotionProvider,
  LetterReveal,
  Marquee,
  StackSection,
  TiltCard,
} from "@/components/motion";
import { DemoButton, DemoRequestProvider } from "@/components/solaris/DemoRequest";

/* -------------------------------------------------------------------------- */
/*  Brand config — Solaris ERP Brand Identity v1 ("the brand by day")          */
/* -------------------------------------------------------------------------- */

const CONTACT_URL = "/#contact";

const NOVA = "#3D7BFF";
const EASE = [0.22, 1, 0.36, 1] as const;

/** Official mark (gradient on white). Only place it on white grounds; never add glows or shadows. */
function SolarisMark({ size = 32, className = "" }: { size?: number; className?: string }) {
  return (
    <Image
      src="/solaris/solaris-mark.png"
      alt="Solaris ERP"
      width={Math.round(size * (310 / 271))}
      height={size}
      className={className}
    />
  );
}

/** Official horizontal lockup (gradient mark + wordmark) on white. Keep it 24px tall or more. */
function SolarisLockup({ height = 28, className = "" }: { height?: number; className?: string }) {
  return (
    <Image
      src="/solaris/solaris-lockup.png"
      alt="Solaris ERP"
      width={Math.round(height * (854 / 169))}
      height={height}
      className={className}
      priority
    />
  );
}

/* -------------------------------------------------------------------------- */
/*  Brand building blocks                                                     */
/* -------------------------------------------------------------------------- */

/** Orbit lines — the brand's graphic device: concentric stadiums tilted 38°. */
function OrbitLines({ className = "", withDot = true }: { className?: string; withDot?: boolean }) {
  // Stadiums centred at (500, 500) in a 1000×1000 box, tilted −38° (lower left → upper right)
  const rings = [
    { w: 900, h: 300 },
    { w: 680, h: 220 },
    { w: 460, h: 140 },
  ];
  const stadium = ({ w, h }: { w: number; h: number }) => {
    const x = 500 - w / 2;
    const y = 500 - h / 2;
    const r = h / 2;
    return `M ${x + r} ${y} H ${x + w - r} A ${r} ${r} 0 0 1 ${x + w - r} ${y + h} H ${x + r} A ${r} ${r} 0 0 1 ${x + r} ${y} Z`;
  };

  return (
    <div aria-hidden className={`pointer-events-none ${className}`}>
      <div className="relative w-full h-full" style={{ transform: "rotate(-38deg)" }}>
        <svg viewBox="0 0 1000 1000" className="absolute inset-0 w-full h-full overflow-visible">
          {rings.map((r, i) => (
            <path
              key={i}
              d={stadium(r)}
              pathLength={1}
              className="draw-line"
              style={{ animationDelay: `${0.3 + i * 0.25}s` }}
              fill="none"
              stroke="#CBD3E1"
              strokeWidth="1.2"
              vectorEffect="non-scaling-stroke"
            />
          ))}
        </svg>
        {withDot && (
          <span
            className="orbit-dot absolute left-0 top-0 w-2.5 h-2.5 -ml-[5px] -mt-[5px] rounded-full"
            style={{
              background: NOVA,
              offsetPath: `path("${stadium(rings[1])}")`,
              ["--orbit-dot-duration" as string]: "22s",
            }}
          />
        )}
      </div>
    </div>
  );
}

function Highlight({ children }: { children: ReactNode }) {
  return <span className="text-[#3D7BFF]">{children}</span>;
}

function BrandHeading({
  eyebrow,
  title,
  description,
  align = "center",
  className = "",
}: {
  eyebrow: string;
  title: ReactNode;
  description?: string;
  align?: "center" | "left";
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24, filter: "blur(10px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.8, ease: EASE }}
      className={`max-w-3xl ${className.includes("mb-") ? "" : "mb-14"} ${align === "center" ? "mx-auto text-center" : ""} ${className}`}
    >
      <span className="font-label inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.24em] text-[#3D7BFF] mb-4">
        <span className="h-px w-6 bg-[#3D7BFF]/50" />
        {eyebrow}
      </span>
      <h2 className="text-3xl sm:text-4xl md:text-[2.7rem] font-semibold leading-[1.15] text-[#0A0F1A]">{title}</h2>
      {description && <p className="mt-5 text-base sm:text-lg leading-relaxed text-slate-600">{description}</p>}
    </motion.div>
  );
}

/** "Book a Free Demo": opens the demo request form popup. */
function BookDemoButton() {
  return (
    <DemoButton className="inline-flex items-center justify-center px-7 py-4 rounded-xl bg-[#1F4FD8] hover:bg-[#3D7BFF] text-white font-semibold transition-all duration-300 shadow-[0_10px_30px_-10px_rgba(31,79,216,0.6)] hover:-translate-y-0.5">
      Book a Free Demo
    </DemoButton>
  );
}

function IconTile({ icon: Icon, solid = false }: { icon: LucideIcon; solid?: boolean }) {
  return (
    <div
      className={`w-12 h-12 rounded-xl flex items-center justify-center transition-colors ${
        solid ? "bg-[#3D7BFF] text-white" : "bg-[#3D7BFF]/10 text-[#3D7BFF] group-hover:bg-[#3D7BFF] group-hover:text-white"
      }`}
    >
      <Icon className="w-6 h-6" />
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  1. Hero                                                                   */
/* -------------------------------------------------------------------------- */

function DashboardMockup() {
  const sidebar = [
    { icon: BarChart3, label: "Dashboard", active: true },
    { icon: ShoppingCart, label: "Sales & POS" },
    { icon: Boxes, label: "Inventory" },
    { icon: Truck, label: "Purchases" },
    { icon: Target, label: "CRM" },
    { icon: Users, label: "HRM" },
    { icon: Wallet, label: "Finance" },
    { icon: Receipt, label: "Reports" },
  ];
  const bars = [42, 58, 51, 72, 64, 86, 78, 94, 70, 88, 97, 82];

  return (
    <div className="relative">
      <div className="relative rounded-2xl border border-slate-200 bg-white shadow-[0_40px_80px_-30px_rgba(10,15,26,0.25)] overflow-hidden">
        {/* Window bar */}
        <div className="flex items-center gap-2 px-4 py-3 border-b border-slate-100 bg-[#F4F6FA]">
          <span className="w-2.5 h-2.5 rounded-full bg-slate-300" />
          <span className="w-2.5 h-2.5 rounded-full bg-slate-300" />
          <span className="w-2.5 h-2.5 rounded-full bg-slate-300" />
          <span className="font-label ml-3 text-[11px] text-[#8E99AA] truncate">app.solaris-erp / dashboard</span>
        </div>

        <div className="flex">
          {/* Sidebar */}
          <aside className="hidden sm:flex flex-col gap-1 w-44 shrink-0 border-r border-slate-100 p-3 bg-white">
            <div className="px-2 pb-3 mb-1 border-b border-slate-100">
              <SolarisLockup height={24} />
            </div>
            {sidebar.map((item) => (
              <div
                key={item.label}
                className={`flex items-center gap-2 px-2 py-1.5 rounded-md text-[11px] font-medium ${
                  item.active ? "bg-[#3D7BFF] text-white" : "text-slate-500"
                }`}
              >
                <item.icon className="w-3.5 h-3.5" />
                {item.label}
              </div>
            ))}
          </aside>

          {/* Main */}
          <div className="flex-1 p-4 space-y-3 min-w-0">
            <div className="grid grid-cols-3 gap-2">
              {[
                { label: "Today's Sales", value: "৳ 4,82,300", delta: "+12.4%", tone: "text-emerald-600" },
                { label: "Stock Value", value: "৳ 38.6L", delta: "3 low", tone: "text-amber-600" },
                { label: "Receivables", value: "৳ 6,14,900", delta: "-4.1%", tone: "text-emerald-600" },
              ].map((kpi) => (
                <div key={kpi.label} className="rounded-lg border border-slate-100 p-2.5">
                  <div className="text-[10px] text-[#8E99AA] truncate">{kpi.label}</div>
                  <div className="text-sm font-bold text-[#0A0F1A] mt-0.5 truncate">{kpi.value}</div>
                  <div className={`text-[10px] font-semibold ${kpi.tone}`}>{kpi.delta}</div>
                </div>
              ))}
            </div>

            <div className="rounded-lg border border-slate-100 p-3">
              <div className="flex items-center justify-between mb-2">
                <span className="text-[11px] font-bold text-slate-700">Revenue · last 12 months</span>
                <span className="font-label text-[10px] px-1.5 py-0.5 rounded bg-[#3D7BFF]/10 text-[#3D7BFF] font-semibold">LIVE</span>
              </div>
              <div className="flex items-end gap-1.5 h-20">
                {bars.map((h, i) => (
                  <motion.div
                    key={i}
                    initial={{ height: 0 }}
                    animate={{ height: `${h}%` }}
                    transition={{ duration: 0.7, delay: 1.2 + i * 0.05, ease: EASE }}
                    className={`flex-1 rounded-t ${i === bars.length - 2 ? "bg-[#1F4FD8]" : "bg-[#A9C6FF]"}`}
                  />
                ))}
              </div>
            </div>

            <div className="rounded-lg border border-slate-100 divide-y divide-slate-100">
              {[
                { t: "POS #10482 · Walk-in Buyer", s: "Paid · Card", c: "text-emerald-600" },
                { t: "PO-2291 · Supplier received", s: "Stock +240", c: "text-[#3D7BFF]" },
                { t: "Lead → Quotation · Q-0187", s: "Pending", c: "text-amber-600" },
              ].map((row) => (
                <div key={row.t} className="flex items-center justify-between px-3 py-2 text-[11px]">
                  <span className="text-slate-600 truncate">{row.t}</span>
                  <span className={`font-semibold shrink-0 ml-2 ${row.c}`}>{row.s}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Floating chips */}
      <motion.div
        animate={{ y: [0, -8, 0] }}
        transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
        className="absolute -top-5 -right-3 lg:-right-24 hidden sm:flex items-center gap-2 bg-white px-3.5 py-2.5 rounded-xl shadow-xl shadow-slate-300/40 border border-slate-100"
      >
        <span className="p-1.5 rounded-lg bg-[#3D7BFF]/10 text-[#3D7BFF]">
          <PackageCheck className="w-4 h-4" />
        </span>
        <div className="text-[11px] leading-tight">
          <div className="font-bold text-[#0A0F1A]">Stock auto-updated</div>
          <div className="text-slate-500">from every sale</div>
        </div>
      </motion.div>
      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ repeat: Infinity, duration: 5, ease: "easeInOut", delay: 1 }}
        className="absolute -bottom-5 -left-3 lg:-left-24 hidden sm:flex items-center gap-2 bg-white px-3.5 py-2.5 rounded-xl shadow-xl shadow-slate-300/40 border border-slate-100"
      >
        <span className="p-1.5 rounded-lg bg-[#3D7BFF]/10 text-[#3D7BFF]">
          <ShieldCheck className="w-4 h-4" />
        </span>
        <div className="text-[11px] leading-tight">
          <div className="font-bold text-[#0A0F1A]">Role-based access</div>
          <div className="text-slate-500">+ full system logs</div>
        </div>
      </motion.div>
    </div>
  );
}

function HeroSection() {
  const enter = (delay: number) => ({
    initial: { opacity: 0, y: 14, filter: "blur(6px)" },
    animate: { opacity: 1, y: 0, filter: "blur(0px)" },
    transition: { duration: 0.65, delay, ease: EASE },
  });

  return (
    <section className="relative pt-32 lg:pt-40 pb-28 overflow-hidden bg-white">
      {/* Soft Nova light + faint grid, as on the home hero (backdrop only, never on the mark) */}
      <div
        aria-hidden
        className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_60%_45%_at_50%_0%,rgba(61,123,255,0.12),transparent_70%),radial-gradient(ellipse_45%_35%_at_90%_15%,rgba(169,198,255,0.22),transparent_70%),linear-gradient(to_bottom,#F4F6FA,#ffffff_60%)]"
      />
      <div aria-hidden className="absolute inset-0 pointer-events-none grid-texture grid-texture--nova" />
      <OrbitLines className="absolute -right-[20%] -top-[10%] w-[900px] h-[900px] opacity-90" />
      <OrbitLines className="absolute -left-[30%] top-[35%] w-[800px] h-[800px] opacity-60 hidden lg:block" withDot={false} />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="max-w-4xl mx-auto text-center flex flex-col items-center">
          <motion.div
            {...enter(0)}
            className="inline-flex items-center gap-3 px-4 py-2.5 rounded-full bg-white border border-slate-200 mb-8"
          >
            <SolarisLockup height={24} />
            <span className="font-label text-[11px] uppercase tracking-[0.2em] text-[#8E99AA] border-l border-slate-200 pl-3">
              by NoventraTech
            </span>
          </motion.div>

          <LetterReveal
            delay={0.15}
            highlightColor={NOVA}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-[4.2rem] font-semibold text-[#0A0F1A] leading-[1.06] mb-7"
            segments={[{ text: "Run your whole business from " }, { text: "one bright command center", highlight: true }]}
          />

          <motion.p {...enter(0.75)} className="text-base sm:text-lg md:text-xl text-slate-600 leading-relaxed mb-9 max-w-2xl">
            Solaris ERP connects sales &amp; POS, inventory, purchasing, CRM, HR &amp; payroll, finance and reporting in one
            cloud platform, so every team works from the same live numbers.
          </motion.p>

          <motion.div {...enter(0.85)} className="flex flex-col sm:flex-row gap-4 mb-9 w-full sm:w-auto">
            <BookDemoButton />
          </motion.div>

          <motion.ul {...enter(0.95)} className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm font-medium text-slate-600">
            {["10+ integrated modules", "Cloud-based, any device", "Multi-currency"].map((t) => (
              <li key={t} className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-[#3D7BFF]" />
                {t}
              </li>
            ))}
          </motion.ul>
        </div>

        <div className="relative mt-20">
          {/* Connector lines drawing into the product, like the home hero */}
          <svg
            aria-hidden
            viewBox="0 0 1200 260"
            preserveAspectRatio="none"
            className="hidden md:block absolute -top-20 left-0 w-full h-[260px] pointer-events-none"
          >
            <path pathLength={1} className="draw-line" style={{ animationDelay: "1.1s" }} d="M600 0 C 600 90, 220 70, 140 230" fill="none" stroke={NOVA} strokeOpacity="0.35" strokeWidth="1.5" />
            <path pathLength={1} className="draw-line" style={{ animationDelay: "1.25s" }} d="M600 0 C 600 90, 980 70, 1060 230" fill="none" stroke="#1F4FD8" strokeOpacity="0.3" strokeWidth="1.5" />
            <path pathLength={1} className="draw-line" style={{ animationDelay: "1.4s" }} d="M600 0 L 600 80" fill="none" stroke={NOVA} strokeOpacity="0.3" strokeWidth="1.5" />
            <circle cx="140" cy="230" r="4" fill={NOVA} className="draw-line" style={{ animationDelay: "2s" }} />
            <circle cx="1060" cy="230" r="4" fill="#1F4FD8" className="draw-line" style={{ animationDelay: "2s" }} />
          </svg>

          <motion.div
            initial={{ opacity: 0, y: 60, scale: 0.96, filter: "blur(10px)" }}
            animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
            transition={{ duration: 1, delay: 0.9, ease: EASE }}
            className="relative max-w-4xl mx-auto text-left"
          >
            <DashboardMockup />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/** Product facts strip under the hero, mirroring the home page HeroStats. */
function HeroStats() {
  const stats = [
    { icon: Boxes, value: "11", label: "Integrated modules", sub: "Sales to payroll" },
    { icon: Database, value: "1", label: "Shared database", sub: "One source of truth" },
    { icon: Wallet, value: "3+", label: "Payment methods", sub: "Cash, card & bank" },
    { icon: Globe, value: "24/7", label: "Cloud access", sub: "Any device, anywhere" },
  ];

  return (
    <section aria-label="Solaris ERP at a glance" className="relative z-10 pt-4">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-slate-200/80 rounded-2xl overflow-hidden border border-slate-200/80">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: i * 0.08 }}
              className="flex items-center gap-4 bg-white px-4 sm:px-6 py-7"
            >
              <div className="hidden sm:flex w-12 h-12 shrink-0 rounded-xl bg-[#3D7BFF]/10 text-[#3D7BFF] items-center justify-center">
                <s.icon className="w-6 h-6" />
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-semibold text-[#0A0F1A] leading-none [font-family:var(--font-sora)]">
                  <DigitRoll value={s.value} />
                </div>
                <div className="text-sm font-semibold text-[#0A0F1A] mt-1.5">{s.label}</div>
                <div className="text-xs text-slate-500 mt-0.5">{s.sub}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*  2. Who Solaris is for                                                     */
/* -------------------------------------------------------------------------- */

function AudienceSection() {
  const audiences = [
    {
      icon: Store,
      title: "Retailers & multi-outlet stores",
      text: "Fast POS checkout, barcode printing and stock that stays accurate across every counter and warehouse.",
    },
    {
      icon: Truck,
      title: "Distributors & wholesalers",
      text: "Supplier purchasing, lot tracking, stock transfers and supplier returns, all in one flow.",
    },
    {
      icon: Briefcase,
      title: "Service & project companies",
      text: "Projects, teams, tasks and quotations with commissions and KPIs that track themselves.",
    },
    {
      icon: Building2,
      title: "Growing SMEs",
      text: "Replace a pile of spreadsheets and disconnected apps with one system your whole team can use.",
    },
  ];
  const roles = ["Business owners", "Operations managers", "Accountants", "Sales teams", "HR managers", "Store staff"];

  return (
    <section id="who-its-for" className="pt-28 pb-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <BrandHeading
          eyebrow="Who Solaris is for"
          title={<>Built for businesses that have <Highlight>outgrown spreadsheets</Highlight></>}
          description="Solaris ERP suits growing companies that sell, stock, buy and employ, and need it all to add up."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {audiences.map((a, i) => (
            <BlurIn key={a.title} delay={i * 0.08}>
              <TiltCard className="group h-full p-6 rounded-2xl bg-white border border-slate-200 hover:border-[#3D7BFF]/40 hover:shadow-xl hover:shadow-slate-200/60 transition-[box-shadow,border-color] duration-300">
                <div className="mb-5">
                  <IconTile icon={a.icon} />
                </div>
                <h3 className="font-semibold text-[#0A0F1A] mb-2">{a.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{a.text}</p>
              </TiltCard>
            </BlurIn>
          ))}
        </div>
      </div>

      <div className="mt-12">
        <p className="font-label text-center text-[11px] uppercase tracking-[0.24em] text-[#8E99AA] mb-4">Made for</p>
        <Marquee duration={30}>
          {[...roles, ...roles].map((r, i) => (
            <span key={`${r}-${i}`} className="px-5 py-2 rounded-full bg-white border border-slate-200 text-sm font-medium text-slate-700 whitespace-nowrap">
              {r}
            </span>
          ))}
        </Marquee>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*  3. Business problems                                                      */
/* -------------------------------------------------------------------------- */

function ProblemsSection() {
  const problems = [
    { icon: FileSpreadsheet, title: "Data scattered across spreadsheets", text: "Sales in one file, stock in another, payroll somewhere else. Nobody trusts the numbers." },
    { icon: Boxes, title: "Stock that never matches", text: "Overselling, dead stock and surprise shortages because inventory is updated by hand." },
    { icon: Unplug, title: "Disconnected tools", text: "POS, accounting and HR apps that don't talk to each other, so the same data gets typed in twice." },
    { icon: Clock, title: "Reports take days", text: "Month-end means chasing people for figures instead of making decisions." },
    { icon: TriangleAlert, title: "No control or audit trail", text: "Anyone can change anything, and nobody knows who did it or when." },
    { icon: Coins, title: "Cash leaking quietly", text: "Unpaid invoices, untracked commissions and supplier dues slip through the cracks." },
  ];

  return (
    <section id="problems" className="pt-28 pb-24 relative overflow-hidden">
      <OrbitLines className="absolute -left-[15%] -top-[20%] w-[700px] h-[700px] opacity-70" withDot={false} />
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
        <BrandHeading
          eyebrow="The problem"
          title="Growing businesses run into the same walls"
          description="If any of these sound familiar, your tools are slowing you down."
        />
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {problems.map((p, i) => (
            <BlurIn key={p.title} delay={(i % 3) * 0.08}>
              <div className="h-full p-6 rounded-2xl bg-white border border-slate-200 hover:border-slate-300 hover:shadow-lg transition-all">
                <div className="w-11 h-11 rounded-xl bg-[#F4F6FA] border border-slate-200 text-[#1A2230] flex items-center justify-center mb-4">
                  <p.icon className="w-5 h-5" />
                </div>
                <h3 className="font-semibold text-[#0A0F1A] mb-2">{p.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{p.text}</p>
              </div>
            </BlurIn>
          ))}
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*  4. Solution & benefits                                                    */
/* -------------------------------------------------------------------------- */

function SolutionSection() {
  const benefits = [
    { icon: Database, title: "One source of truth", text: "Every sale, purchase, payment and payslip lands in the same database, live." },
    { icon: Repeat, title: "Automation, not re-typing", text: "A POS sale updates stock, finance and commissions automatically." },
    { icon: BarChart3, title: "Reports in seconds", text: "Sales, purchase, stock, attendance, salary and commission reports, ready when you are." },
    { icon: ShieldCheck, title: "Control with confidence", text: "Role management, user permissions and system logs show who did what." },
    { icon: Globe, title: "Work from anywhere", text: "Cloud-based and browser-first, so owners can check the business from any device." },
    { icon: Coins, title: "Built for local business", text: "Multi-currency, cash, card and bank transfer payments, plus your own payment methods." },
  ];

  return (
    <section id="solution" className="pt-28 pb-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 lg:sticky lg:top-32">
            <BrandHeading
              align="left"
              eyebrow="The Solaris solution"
              title={<>Everything connected. <Highlight>Nothing lost.</Highlight></>}
              description="Solaris ERP replaces scattered tools with one platform that covers the entire business, from the first lead to the final report."
            />
            <BlurIn delay={0.1}>
              <div className="relative overflow-hidden rounded-2xl bg-[#3D7BFF] p-6 text-white">
                <OrbitLines className="absolute -right-24 -top-24 w-80 h-80 opacity-30 [&_path]:stroke-white" withDot={false} />
                <div className="relative flex items-center gap-3 mb-4">
                  <Sparkles className="w-5 h-5" />
                  <span className="font-semibold">What changes on day one</span>
                </div>
                <ul className="relative space-y-3 text-sm text-white/90">
                  {[
                    "Every team logs in to the same system",
                    "Stock moves the moment something is sold or received",
                    "Owners see today's numbers today, not next month",
                  ].map((t) => (
                    <li key={t} className="flex gap-2.5">
                      <Check className="w-4 h-4 mt-0.5 shrink-0" />
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            </BlurIn>
          </div>

          <div className="lg:col-span-7 grid sm:grid-cols-2 gap-5">
            {benefits.map((b, i) => (
              <BlurIn key={b.title} delay={(i % 2) * 0.08}>
                <div className="group h-full p-6 rounded-2xl border border-slate-200 bg-white hover:shadow-lg hover:border-[#3D7BFF]/40 transition-all">
                  <div className="mb-4">
                    <IconTile icon={b.icon} />
                  </div>
                  <h3 className="font-semibold text-[#0A0F1A] mb-2">{b.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{b.text}</p>
                </div>
              </BlurIn>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*  5. Connected workflow — "everything orbits one system"                    */
/* -------------------------------------------------------------------------- */

const WORKFLOW = [
  { icon: Target, module: "CRM", title: "Capture the lead", text: "Leads, campaigns and lead tracking" },
  { icon: Receipt, module: "Sales", title: "Quote & sell", text: "Quotations become orders or POS sales" },
  { icon: Boxes, module: "Inventory", title: "Stock adjusts", text: "Warehouse stock updates instantly" },
  { icon: Truck, module: "Purchasing", title: "Restock", text: "Purchase from suppliers, track lots" },
  { icon: Wallet, module: "Finance", title: "Money posts", text: "Payments, accounts and transactions" },
  { icon: UserCog, module: "HRM", title: "People get paid", text: "Commissions, KPIs and payroll" },
  { icon: BarChart3, module: "Reports", title: "You decide", text: "Live reports across the business" },
];

function WorkflowOrbit() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "-20%" });
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const R = 42;

  useEffect(() => {
    if (!inView || paused) return;
    const id = setInterval(() => setActive((a) => (a + 1) % WORKFLOW.length), 2600);
    return () => clearInterval(id);
  }, [inView, paused]);

  const step = WORKFLOW[active];

  return (
    <div ref={ref} className="relative mx-auto aspect-square w-full max-w-[580px]" onMouseLeave={() => setPaused(false)}>
      <svg aria-hidden viewBox="0 0 100 100" className="absolute inset-0 w-full h-full">
        <circle cx="50" cy="50" r={R} fill="none" stroke="#E2E8F0" strokeWidth="0.35" />
        <circle cx="50" cy="50" r={R} fill="none" stroke={NOVA} strokeWidth="0.45" strokeDasharray="0.8 2" opacity="0.55" />
      </svg>

      {/* Module orbiting the system */}
      <div aria-hidden className="absolute inset-[8%] ring-travel" style={{ ["--ring-duration" as string]: "16s" }}>
        <span className="absolute left-1/2 -top-1.5 -translate-x-1/2 w-3 h-3 rounded-full bg-[#3D7BFF]" />
      </div>

      {/* The system (centre) */}
      <div className="absolute inset-[23%] rounded-full bg-white border border-slate-200 shadow-[0_30px_60px_-25px_rgba(10,15,26,0.25)] flex items-center justify-center text-center p-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 12, filter: "blur(6px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            exit={{ opacity: 0, y: -12, filter: "blur(6px)" }}
            transition={{ duration: 0.45, ease: EASE }}
            aria-live="polite"
          >
            <div className="flex justify-center mb-4">
              <SolarisMark size={40} />
            </div>
            <div className="font-label text-[11px] tracking-[0.22em] text-[#3D7BFF] mb-1">
              {String(active + 1).padStart(2, "0")} · {step.module.toUpperCase()}
            </div>
            <h3 className="text-2xl font-semibold text-[#0A0F1A] mb-2">{step.title}</h3>
            <p className="text-sm text-slate-600 leading-relaxed max-w-[210px] mx-auto">{step.text}</p>
          </motion.div>
        </AnimatePresence>
      </div>

      {WORKFLOW.map((s, i) => {
        const angle = (-90 + (i * 360) / WORKFLOW.length) * (Math.PI / 180);
        const isActive = i === active;
        return (
          <button
            key={s.title}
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
            aria-label={`Step ${i + 1}: ${s.module}, ${s.title}`}
            className="group absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center gap-2"
            style={{ left: `${50 + R * Math.cos(angle)}%`, top: `${50 + R * Math.sin(angle)}%` }}
          >
            <span
              className={`w-14 h-14 rounded-2xl flex items-center justify-center border transition-all duration-300 ${
                isActive
                  ? "bg-[#3D7BFF] border-[#3D7BFF] text-white scale-110"
                  : "bg-white border-slate-200 text-[#3D7BFF] shadow-md shadow-slate-200/70 group-hover:border-[#3D7BFF]/50"
              }`}
            >
              <s.icon className="w-6 h-6" />
            </span>
            <span
              className={`font-label text-[11px] uppercase tracking-[0.16em] px-2 py-0.5 rounded-full bg-white whitespace-nowrap ${
                isActive ? "text-[#0A0F1A]" : "text-[#8E99AA]"
              }`}
            >
              {s.module}
            </span>
          </button>
        );
      })}
    </div>
  );
}

function WorkflowSection() {
  return (
    <section id="workflow" className="pt-28 pb-24 overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <BrandHeading
          eyebrow="Connected workflow"
          title={<>One action. <Highlight>Every department updated.</Highlight></>}
          description="In Solaris, data flows from one module to the next on its own, so nobody has to re-enter it."
        />

        <div className="hidden lg:block">
          <WorkflowOrbit />
        </div>

        {/* Mobile: vertical line with a travelling pulse */}
        <ol className="lg:hidden relative ml-6 space-y-6 max-w-xl mx-auto">
          <span aria-hidden className="absolute -left-px top-2 bottom-2 w-0.5 bg-[#3D7BFF]/25" />
          <span aria-hidden className="line-travel absolute -left-[5px] w-2.5 h-2.5 rounded-full bg-[#3D7BFF]" />
          {WORKFLOW.map((s, i) => (
            <motion.li
              key={s.title}
              className="relative pl-10"
              initial={{ opacity: 0, y: 18, filter: "blur(6px)" }}
              whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.04 }}
            >
              <span className="absolute -left-[22px] top-0 w-11 h-11 rounded-xl bg-white border border-slate-200 shadow-md flex items-center justify-center text-[#3D7BFF]">
                <s.icon className="w-5 h-5" />
              </span>
              <span className="font-label text-[11px] tracking-[0.18em] text-[#3D7BFF]">
                {String(i + 1).padStart(2, "0")} · {s.module.toUpperCase()}
              </span>
              <h3 className="font-semibold text-[#0A0F1A]">{s.title}</h3>
              <p className="text-sm text-slate-600">{s.text}</p>
            </motion.li>
          ))}
        </ol>

        <div className="max-w-2xl mx-auto mt-16 text-center">
          <FocusWords
            className="text-2xl sm:text-3xl font-semibold text-[#0A0F1A] leading-snug [font-family:var(--font-sora)]"
            text="Everything in the business orbits one system."
          />
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*  6. Modules                                                                */
/* -------------------------------------------------------------------------- */

type Module = { icon: LucideIcon; name: string; tagline: string; features: string[] };

const MODULES: Module[] = [
  {
    icon: ShoppingCart,
    name: "Sales & POS",
    tagline: "Sell faster at the counter and beyond",
    features: ["POS console with printable receipts", "Quotations & orders", "Customer types & walk-in buyers", "Exchange panel & promotions", "Cash, card & bank transfer"],
  },
  {
    icon: Boxes,
    name: "Inventory & Warehouse",
    tagline: "Always know what you have and where",
    features: ["Products, categories, brands & attributes", "Variants, tags & parts", "Lot tracking & barcode printing", "Warehouse locations & units", "Stock transfer & stock history"],
  },
  {
    icon: Truck,
    name: "Purchasing & Suppliers",
    tagline: "Buy smarter, pay suppliers on time",
    features: ["Supplier directory", "Purchase orders & confirmation", "Supplier returns", "Supplier dues & payments", "Purchase reports"],
  },
  {
    icon: Target,
    name: "CRM",
    tagline: "Turn leads into loyal customers",
    features: ["Lead capture & lead tracking", "Customer database", "Marketing campaigns", "Customer purchase history", "Follow-ups & notes"],
  },
  {
    icon: Users,
    name: "HRM & Payroll",
    tagline: "Your people, organised",
    features: ["Employee portal", "Attendance & shift management", "Leave management", "Salary setup, payment & reports", "Loans & loan payments"],
  },
  {
    icon: Wallet,
    name: "Finance & Accounts",
    tagline: "Every taka accounted for",
    features: ["Accounts & transactions", "Configurable payment methods", "Multi-currency support", "Receivables & payables", "Cash flow overview"],
  },
  {
    icon: Briefcase,
    name: "Projects & Tasks",
    tagline: "Deliver work on schedule",
    features: ["Projects & project phases", "Project teams", "Calendar & daily tasks", "Task priority & status", "Notes & remarks"],
  },
  {
    icon: Coins,
    name: "Commissions & KPI",
    tagline: "Reward performance automatically",
    features: ["Commission rules", "Commission reports", "KPI targets vs. achieved", "Employee performance view", "Sales team incentives"],
  },
  {
    icon: BarChart3,
    name: "Reports & Analytics",
    tagline: "Decisions backed by live data",
    features: ["Sales & sold-product reports", "Stock & purchase reports", "Attendance & salary reports", "Business summary dashboard", "Commission reports"],
  },
  {
    icon: Globe,
    name: "Website & CMS",
    tagline: "Your storefront, managed in the ERP",
    features: ["Header menu setup", "Hero sliders", "Footer setup", "Media storage", "Company profile"],
  },
  {
    icon: ShieldCheck,
    name: "Users, Roles & Security",
    tagline: "The right access for every person",
    features: ["Role management", "User accounts", "Granular permissions", "System logs & audit trail", "Company-wide settings"],
  },
];

function ModuleCard({ mod, index }: { mod: Module; index: number }) {
  const featured = index === 0;
  return (
    <div
      className={`relative h-full overflow-hidden rounded-3xl border p-8 sm:p-10 flex flex-col ${
        featured
          ? "bg-gradient-to-br from-[#EAF1FF] via-white to-[#F4F6FA] border-[#3D7BFF]/30 shadow-2xl shadow-[#3D7BFF]/15"
          : "bg-gradient-to-br from-[#F4F6FA] via-white to-white border-slate-200 shadow-2xl shadow-slate-300/40"
      }`}
    >
      <div
        aria-hidden
        className="absolute -top-24 -right-24 w-80 h-80 rounded-full bg-[radial-gradient(circle,rgba(61,123,255,0.18),transparent_70%)]"
      />
      <div aria-hidden className="absolute inset-0 grid-texture grid-texture--nova opacity-60" />
      <OrbitLines className="absolute -right-32 -bottom-40 w-[420px] h-[420px] opacity-60" withDot={false} />

      <div className="relative flex-1">
        <div className="flex items-center gap-3 mb-6">
          <span className="w-12 h-12 rounded-2xl flex items-center justify-center text-white bg-gradient-to-br from-[#3D7BFF] to-[#1F4FD8] shadow-lg shadow-[#1F4FD8]/25">
            <mod.icon className="w-6 h-6" />
          </span>
          <span className="font-label text-[11px] uppercase tracking-[0.2em] text-[#3D7BFF]">
            Module {String(index + 1).padStart(2, "0")} / {String(MODULES.length).padStart(2, "0")}
          </span>
        </div>
        <h3 className="text-3xl sm:text-4xl font-semibold text-[#0A0F1A] mb-3">{mod.name}</h3>
        <p className="text-slate-600 text-lg max-w-md mb-8">{mod.tagline}</p>
        <ul className="grid sm:grid-cols-2 gap-x-4 gap-y-2.5 mb-10">
          {mod.features.map((f) => (
            <li key={f} className="flex items-center gap-2 text-sm font-medium text-slate-700">
              <CheckCircle2 className="w-4 h-4 text-[#3D7BFF] shrink-0" />
              {f}
            </li>
          ))}
        </ul>
      </div>

      <DemoButton
        module={mod.name}
        showArrow={false}
        className={`relative inline-flex items-center self-start px-6 py-3 rounded-xl font-semibold transition-all hover:-translate-y-0.5 group ${
          featured ? "bg-[#1F4FD8] hover:bg-[#3D7BFF] text-white shadow-lg shadow-[#1F4FD8]/30" : "bg-[#0A0F1A] text-white hover:bg-[#1F4FD8]"
        }`}
      >
        See {mod.name} in a demo
        <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
      </DemoButton>
    </div>
  );
}

const MODULES_HEADING = {
  eyebrow: "Modules",
  title: (
    <>
      {MODULES.length} modules. <Highlight>One login.</Highlight>
    </>
  ),
  description: "Start with the modules you need today and switch on more as you grow.",
};

/** Desktop: section pins while scrolling and the module deck advances card by card (like the home products deck). */
function ModulesPinnedDeck() {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const count = MODULES.length;
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    setActive(Math.min(count - 1, Math.max(0, Math.floor(v * count))));
  });

  const scrollTo = (i: number) => {
    const el = ref.current;
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY;
    const travel = el.offsetHeight - window.innerHeight;
    window.scrollTo({ top: top + (travel * (i + 0.5)) / count, behavior: "smooth" });
  };

  return (
    <div ref={ref} className="relative hidden lg:block" style={{ height: `${count * 45 + 40}vh` }}>
      <div className="sticky top-0 h-screen flex items-center pt-16">
        <div className="container mx-auto px-8 grid grid-cols-12 gap-10 items-center">
          {/* Left: heading + progress rail */}
          <div className="col-span-5">
            <BrandHeading align="left" className="mb-8" {...MODULES_HEADING} />

            <div className="relative pl-8">
              <div className="absolute left-[7px] top-2 bottom-2 w-0.5 bg-slate-200 rounded-full" />
              <motion.div
                className="absolute left-[7px] top-2 bottom-2 w-0.5 origin-top rounded-full bg-gradient-to-b from-[#1F4FD8] to-[#3D7BFF]"
                style={{ scaleY: scrollYProgress }}
              />
              <ul>
                {MODULES.map((m, i) => (
                  <li key={m.name}>
                    <button
                      type="button"
                      onClick={() => scrollTo(i)}
                      aria-current={i === active ? "step" : undefined}
                      className={`relative flex items-center gap-3 py-1.5 text-left transition-colors ${
                        i === active ? "text-[#0A0F1A]" : "text-[#8E99AA] hover:text-slate-600"
                      }`}
                    >
                      <span
                        className={`absolute -left-8 w-4 h-4 rounded-full border-2 transition-all ${
                          i <= active ? "bg-[#3D7BFF] border-[#3D7BFF] scale-100" : "bg-white border-slate-300 scale-75"
                        }`}
                      />
                      <span className={`font-semibold transition-all ${i === active ? "text-base" : "text-sm"}`}>{m.name}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right: stacked deck */}
          <div className="col-span-7 relative h-[540px]">
            {MODULES.map((m, i) => {
              const offset = i - active;
              return (
                <motion.div
                  key={m.name}
                  className="absolute inset-0"
                  style={{ zIndex: count - Math.abs(offset) }}
                  initial={false}
                  animate={
                    offset < 0
                      ? { opacity: 0, y: -80, scale: 0.94, filter: "blur(8px)" }
                      : {
                          opacity: offset > 2 ? 0 : 1 - offset * 0.25,
                          y: offset * 26,
                          scale: 1 - offset * 0.05,
                          filter: offset === 0 ? "blur(0px)" : "blur(1.5px)",
                        }
                  }
                  transition={{ duration: 0.6, ease: EASE }}
                  aria-hidden={offset !== 0}
                >
                  <ModuleCard mod={m} index={i} />
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

/** Mobile / tablet: simple stacked list. */
function ModulesStackedList() {
  return (
    <div className="lg:hidden container mx-auto px-4 md:px-8 pt-28 pb-24">
      <BrandHeading {...MODULES_HEADING} />
      <div className="space-y-5">
        {MODULES.map((m, i) => (
          <BlurIn key={m.name} delay={0.05}>
            <ModuleCard mod={m} index={i} />
          </BlurIn>
        ))}
      </div>
    </div>
  );
}

function ModulesSection() {
  return (
    <section id="modules" className="relative">
      <ModulesPinnedDeck />
      <ModulesStackedList />
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*  7. Industry use cases                                                     */
/* -------------------------------------------------------------------------- */

function IndustriesSection() {
  const industries = [
    {
      icon: Store,
      name: "Retail & Supershops",
      challenge: "Long checkout queues, stock-outs on best-sellers and no idea which outlet is performing.",
      solution: "POS with barcode scanning, live stock per location and daily sales summaries for every outlet.",
      modules: ["Sales & POS", "Inventory", "Reports"],
    },
    {
      icon: ScanBarcode,
      name: "Electronics & Spare Parts",
      challenge: "Thousands of SKUs, part numbers and serial lots that are impossible to track by hand.",
      solution: "Parts catalog, lot tracking, attributes & variants, plus supplier returns for faulty batches.",
      modules: ["Inventory", "Purchasing", "Sales & POS"],
    },
    {
      icon: Truck,
      name: "Wholesale & Distribution",
      challenge: "Bulk purchasing, multiple warehouses and customers on credit with uncollected dues.",
      solution: "Purchase orders, stock transfers between warehouses and receivable tracking per customer type.",
      modules: ["Purchasing", "Inventory", "Finance"],
    },
    {
      icon: Briefcase,
      name: "Service & Agencies",
      challenge: "Projects across teams, sales reps on commission and payroll done in spreadsheets.",
      solution: "Projects, teams and daily tasks alongside commission rules, KPIs and automated payroll.",
      modules: ["Projects", "Commissions & KPI", "HRM & Payroll"],
    },
  ];
  const [active, setActive] = useState(0);
  const ind = industries[active];

  return (
    <section id="industries" className="pt-28 pb-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <BrandHeading
          eyebrow="Industry use cases"
          title="One platform, shaped to your industry"
          description="See how businesses like yours put Solaris ERP to work."
        />

        <div className="flex flex-wrap justify-center gap-2 mb-10" role="tablist">
          {industries.map((item, i) => (
            <button
              key={item.name}
              role="tab"
              aria-selected={active === i}
              onClick={() => setActive(i)}
              className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold border transition-colors ${
                active === i
                  ? "travel-rim travel-rim--nova bg-[#3D7BFF] text-white border-[#3D7BFF]"
                  : "bg-white text-slate-700 border-slate-200 hover:border-[#3D7BFF]/40"
              }`}
            >
              <item.icon className="w-4 h-4" />
              {item.name}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={ind.name}
            initial={{ opacity: 0, y: 14, filter: "blur(8px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            exit={{ opacity: 0, y: -14, filter: "blur(8px)" }}
            transition={{ duration: 0.35, ease: EASE }}
            className="max-w-5xl mx-auto grid md:grid-cols-2 gap-5"
          >
            <TiltCard className="p-8 rounded-3xl bg-white border border-slate-200">
              <span className="font-label inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-[#8E99AA] mb-4">
                <TriangleAlert className="w-4 h-4" /> The challenge
              </span>
              <p className="text-lg text-slate-700 leading-relaxed">{ind.challenge}</p>
            </TiltCard>
            <TiltCard className="relative overflow-hidden p-8 rounded-3xl bg-[#3D7BFF] text-white">
              <OrbitLines className="absolute -right-24 -bottom-24 w-80 h-80 opacity-30 [&_path]:stroke-white" withDot={false} />
              <span className="relative font-label inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-white/80 mb-4">
                <CheckCircle2 className="w-4 h-4" /> With Solaris
              </span>
              <p className="relative text-lg leading-relaxed text-white mb-6">{ind.solution}</p>
              <div className="relative flex flex-wrap gap-2">
                {ind.modules.map((m) => (
                  <span key={m} className="px-3 py-1 rounded-full bg-white/15 text-xs font-semibold">
                    {m}
                  </span>
                ))}
              </div>
            </TiltCard>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*  8. Implementation                                                         */
/* -------------------------------------------------------------------------- */

function ImplementationSection() {
  const steps = [
    { icon: Headphones, title: "Discovery call", text: "We map your processes, outlets, users and the modules you need." },
    { icon: Settings2, title: "Configuration", text: "Company profile, roles, payment methods, warehouses and rules set up for you." },
    { icon: Database, title: "Data migration", text: "We import your products, customers, suppliers and opening stock." },
    { icon: GraduationCap, title: "Team training", text: "Hands-on sessions for owners, managers, cashiers and HR." },
    { icon: Rocket, title: "Go live & support", text: "Launch with our team on standby, then ongoing updates and support." },
  ];

  return (
    <section id="implementation" className="pt-28 pb-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <BrandHeading
          eyebrow="How implementation works"
          title={<>From sign-up to go-live, <Highlight>we handle the heavy lifting</Highlight></>}
          description="Our team implements Solaris with you, so your business keeps running while it switches over."
        />

        <div className="max-w-4xl mx-auto relative">
          <div aria-hidden className="absolute left-6 sm:left-1/2 top-0 bottom-0 w-0.5 bg-[#3D7BFF]/20 sm:-translate-x-1/2" />
          <span
            aria-hidden
            className="line-travel absolute left-6 sm:left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-[#3D7BFF]"
            style={{ animationDuration: "6s" }}
          />
          <div className="space-y-10">
            {steps.map((s, i) => (
              <BlurIn key={s.title} delay={0.05}>
                <div className={`relative flex items-start gap-6 sm:gap-0 ${i % 2 ? "sm:flex-row-reverse" : ""}`}>
                  <div className={`hidden sm:block sm:w-1/2 ${i % 2 ? "sm:pl-12" : "sm:pr-12 sm:text-right"}`}>
                    <StepCard step={i + 1} title={s.title} text={s.text} />
                  </div>
                  <div className="relative z-10 shrink-0 w-12 h-12 rounded-2xl bg-white border border-[#3D7BFF]/30 shadow-md flex items-center justify-center text-[#3D7BFF] sm:absolute sm:left-1/2 sm:-translate-x-1/2">
                    <s.icon className="w-5 h-5" />
                  </div>
                  <div className="sm:hidden flex-1">
                    <StepCard step={i + 1} title={s.title} text={s.text} />
                  </div>
                </div>
              </BlurIn>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function StepCard({ step, title, text }: { step: number; title: string; text: string }) {
  return (
    <div className="p-5 rounded-2xl border border-slate-200 bg-white hover:border-[#3D7BFF]/40 hover:shadow-lg transition-all">
      <span className="font-label text-[11px] text-[#3D7BFF] tracking-[0.2em]">STEP {String(step).padStart(2, "0")}</span>
      <h3 className="font-semibold text-[#0A0F1A] mt-1 mb-1.5">{title}</h3>
      <p className="text-sm text-slate-600 leading-relaxed">{text}</p>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  9. Proof / Testimonials                                                   */
/* -------------------------------------------------------------------------- */

// TODO: Replace with real customer quotes (name, role, company) before launch.
const TESTIMONIALS = [
  {
    quote:
      "Before Solaris we closed the month with three spreadsheets and a lot of guessing. Now stock, sales and supplier dues reconcile themselves.",
    role: "Managing Director",
    company: "Electronics retail chain",
  },
  {
    quote:
      "The POS and inventory link alone paid for it. We stopped overselling and our counters move noticeably faster.",
    role: "Operations Manager",
    company: "Multi-outlet supershop",
  },
  {
    quote:
      "Attendance, salary and commissions used to take our HR team days. With Solaris, payroll is a few clicks.",
    role: "Head of HR",
    company: "Distribution company",
  },
];

function TestimonialsSection() {
  return (
    <section id="testimonials" className="pt-28 pb-24 relative overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <BrandHeading eyebrow="Proof" title="What teams say after switching to Solaris" />
      </div>
      <Marquee duration={50}>
        {[...TESTIMONIALS, ...TESTIMONIALS].map((t, i) => (
          <figure key={i} className="w-[380px] shrink-0 flex flex-col p-7 rounded-2xl bg-white border border-slate-200">
            <Quote className="w-7 h-7 text-[#3D7BFF] mb-5" />
            <blockquote className="text-slate-700 leading-relaxed flex-1">&ldquo;{t.quote}&rdquo;</blockquote>
            <figcaption className="mt-6 pt-5 border-t border-slate-100 flex items-center gap-3">
              <span className="w-10 h-10 rounded-full bg-[#3D7BFF] flex items-center justify-center text-white text-sm font-bold">
                {t.role
                  .split(" ")
                  .map((w) => w[0])
                  .join("")
                  .slice(0, 2)}
              </span>
              <div>
                <div className="text-sm font-semibold text-[#0A0F1A]">{t.role}</div>
                <div className="text-xs text-slate-500">{t.company}</div>
              </div>
            </figcaption>
          </figure>
        ))}
      </Marquee>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*  10. Competitive alternatives                                              */
/* -------------------------------------------------------------------------- */

function ComparisonSection() {
  type Cell = boolean | "partial";
  const rows: { label: string; sheets: Cell; legacy: Cell; solaris: Cell }[] = [
    { label: "POS, inventory, HR & finance in one place", sheets: false, legacy: true, solaris: true },
    { label: "Stock updates automatically on every sale", sheets: false, legacy: true, solaris: true },
    { label: "Affordable for small & mid-sized businesses", sheets: true, legacy: false, solaris: true },
    { label: "Go live in weeks, not months", sheets: true, legacy: false, solaris: true },
    { label: "Easy enough for store staff to use", sheets: "partial", legacy: false, solaris: true },
    { label: "Role-based access & audit logs", sheets: false, legacy: true, solaris: true },
    { label: "Local implementation & support team", sheets: false, legacy: "partial", solaris: true },
    { label: "Built-in website / storefront CMS", sheets: false, legacy: false, solaris: true },
  ];

  const renderCell = (v: Cell, highlight = false) =>
    v === true ? (
      <Check className={`w-5 h-5 mx-auto ${highlight ? "text-white" : "text-[#3D7BFF]"}`} aria-label="Yes" />
    ) : v === "partial" ? (
      <Minus className="w-5 h-5 mx-auto text-[#8E99AA]" aria-label="Partial" />
    ) : (
      <X className="w-5 h-5 mx-auto text-slate-300" aria-label="No" />
    );

  return (
    <section id="compare" className="pt-28 pb-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <BrandHeading
          eyebrow="Competitive alternatives"
          title={<>Why teams choose Solaris over <Highlight>the alternatives</Highlight></>}
          description="Spreadsheets are cheap but chaotic. Legacy enterprise ERPs are powerful but slow and costly. Solaris gives you the power without the weight."
        />

        <BlurIn className="max-w-5xl mx-auto overflow-x-auto">
          <table className="w-full min-w-[640px] border-separate border-spacing-0 text-sm">
            <thead>
              <tr>
                <th className="font-label text-left p-4 text-[11px] uppercase tracking-[0.18em] font-medium text-[#8E99AA] w-[40%]">Capability</th>
                <th className="p-4 font-semibold text-slate-700">Spreadsheets &amp; separate apps</th>
                <th className="p-4 font-semibold text-slate-700">Legacy enterprise ERP</th>
                <th className="p-4 font-semibold text-white bg-[#3D7BFF] rounded-t-2xl">Solaris ERP</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r, i) => (
                <motion.tr
                  key={r.label}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.05 }}
                  className={i % 2 ? "" : "bg-[#F4F6FA]"}
                >
                  <td className="p-4 font-medium text-slate-800 rounded-l-xl">{r.label}</td>
                  <td className="p-4 text-center">{renderCell(r.sheets)}</td>
                  <td className="p-4 text-center">{renderCell(r.legacy)}</td>
                  <td className={`p-4 text-center bg-[#3D7BFF] ${i === rows.length - 1 ? "rounded-b-2xl" : ""}`}>
                    {renderCell(r.solaris, true)}
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </BlurIn>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*  11. Pricing                                                               */
/* -------------------------------------------------------------------------- */

// TODO: Set real prices. Use a figure (e.g. "৳4,999") or keep "Custom".
const PLANS = [
  {
    name: "Starter",
    price: "Custom",
    period: "quote",
    description: "For single-outlet shops getting off spreadsheets.",
    features: ["Sales & POS", "Inventory & barcode printing", "Purchasing & suppliers", "Core reports", "Up to 5 users", "Email support"],
    highlighted: false,
  },
  {
    name: "Business",
    price: "Custom",
    period: "quote",
    description: "For growing teams with multiple outlets or warehouses.",
    features: ["Everything in Starter", "CRM & campaigns", "HRM, attendance & payroll", "Finance & accounts", "Commissions & KPI", "Multi-warehouse & stock transfer", "Priority support"],
    highlighted: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: "quote",
    description: "For larger operations needing custom workflows.",
    features: ["All 11 modules", "Website & CMS", "Custom modules & integrations", "Dedicated onboarding manager", "Data migration included", "SLA-backed support"],
    highlighted: false,
  },
];

function PricingSection() {
  return (
    <section id="pricing" className="pt-28 pb-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <BrandHeading
          eyebrow="Pricing"
          title="Simple plans that grow with you"
          description="Pay for what you use. Every plan includes setup help, training and regular updates."
        />

        <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto items-stretch">
          {PLANS.map((p, i) => (
            <BlurIn key={p.name} delay={i * 0.08} className="h-full">
              <TiltCard
                max={4}
                className={`relative h-full flex flex-col p-8 rounded-3xl bg-white transition-shadow ${
                  p.highlighted
                    ? "border-2 border-[#3D7BFF] shadow-[0_30px_60px_-30px_rgba(61,123,255,0.5)] md:-translate-y-3"
                    : "border border-slate-200 hover:shadow-xl"
                }`}
              >
                {p.highlighted && (
                  <span className="font-label absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-[#3D7BFF] text-white text-[11px] uppercase tracking-[0.16em]">
                    Most popular
                  </span>
                )}
                <h3 className="text-lg font-semibold text-[#0A0F1A]">{p.name}</h3>
                <p className="text-sm mt-1.5 mb-6 text-slate-500">{p.description}</p>
                <div className="flex items-baseline gap-1.5 mb-7">
                  <span className="text-4xl font-semibold text-[#0A0F1A] [font-family:var(--font-sora)]">{p.price}</span>
                  <span className="text-sm text-slate-500">/ {p.period}</span>
                </div>
                <ul className="space-y-3 mb-8 flex-1">
                  {p.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5 text-sm">
                      <CheckCircle2 className="w-5 h-5 shrink-0 text-[#3D7BFF]" />
                      <span className="text-slate-700">{f}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  href={CONTACT_URL}
                  className={`inline-flex items-center justify-center px-6 py-3.5 rounded-xl font-semibold transition-all ${
                    p.highlighted ? "bg-[#1F4FD8] hover:bg-[#3D7BFF] text-white" : "bg-[#F4F6FA] text-[#0A0F1A] hover:bg-slate-200"
                  }`}
                >
                  Get a quote <ArrowRight className="ml-2 w-4 h-4" />
                </Link>
              </TiltCard>
            </BlurIn>
          ))}
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*  12. Trusted company — the maker's logo signs off, it never leads           */
/* -------------------------------------------------------------------------- */

function TrustedCompanySection() {
  const stats = [
    { value: "250+", label: "Projects delivered" },
    { value: "120+", label: "Happy clients" },
    { value: "15+", label: "Countries served" },
    { value: "45+", label: "Senior engineers" },
  ];

  return (
    <section id="trusted" className="pt-28 pb-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden max-w-6xl mx-auto rounded-[2rem] border border-slate-200 bg-white p-8 sm:p-12 lg:p-14 grid lg:grid-cols-2 gap-12 items-center">
          <OrbitLines className="absolute -right-40 -bottom-40 w-[560px] h-[560px] opacity-60" withDot={false} />
          <BlurIn className="relative">
            <span className="font-label inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.24em] text-[#3D7BFF] mb-4">
              <span className="h-px w-6 bg-[#3D7BFF]/50" />
              Trusted company
            </span>
            <h2 className="text-3xl sm:text-4xl font-semibold text-[#0A0F1A] leading-tight mb-5">
              Built and backed by <Highlight>NoventraTech</Highlight>
            </h2>
            <p className="text-slate-600 leading-relaxed mb-6">
              Solaris ERP is designed, built and supported by NoventraTech, a software engineering company that has delivered
              SaaS platforms, POS systems and enterprise software for businesses around the world. When you choose Solaris, you
              get a real engineering team behind your ERP.
            </p>
            <ul className="space-y-2.5 mb-8">
              {["In-house product & engineering team", "Local onboarding and support", "Continuous updates & new features"].map((t) => (
                <li key={t} className="flex items-center gap-2.5 text-sm font-medium text-slate-700">
                  <CheckCircle2 className="w-5 h-5 text-[#3D7BFF]" /> {t}
                </li>
              ))}
            </ul>
            <div className="flex items-center gap-4 pt-6 border-t border-slate-100">
              <span className="font-label text-[11px] uppercase tracking-[0.2em] text-[#8E99AA]">A product by</span>
              <Image src="/nlogo.png" alt="NoventraTech" width={150} height={40} className="h-9 w-auto" />
            </div>
          </BlurIn>

          <div className="relative grid grid-cols-2 gap-4">
            {stats.map((s, i) => (
              <BlurIn key={s.label} delay={i * 0.08}>
                <div className="p-6 rounded-2xl bg-[#F4F6FA] text-center">
                  <div className="text-3xl sm:text-4xl font-semibold text-[#3D7BFF] [font-family:var(--font-sora)]">
                    <DigitRoll value={s.value} />
                  </div>
                  <div className="text-sm font-medium text-slate-600 mt-2">{s.label}</div>
                </div>
              </BlurIn>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*  13. FAQ                                                                   */
/* -------------------------------------------------------------------------- */

function FAQSection() {
  const faqs = [
    {
      q: "What is Solaris ERP?",
      a: "Solaris ERP is a cloud-based business management platform by NoventraTech. It brings sales & POS, inventory, purchasing, CRM, HR & payroll, finance, projects, reporting and website management into one system.",
    },
    {
      q: "Do I need to buy all the modules?",
      a: "No. You can start with the modules you need, such as POS and inventory, and add CRM, HRM, finance or others whenever your business is ready.",
    },
    {
      q: "Can you move my existing data into Solaris?",
      a: "Yes. Our team imports your products, customers, suppliers, employees and opening stock from spreadsheets or your current software during implementation.",
    },
    {
      q: "Does Solaris work with multiple outlets and warehouses?",
      a: "Yes. Solaris supports multiple warehouse locations, stock transfers between them and per-location stock and sales reporting.",
    },
    {
      q: "Is my data secure?",
      a: "Solaris uses role-based access control, so each user only sees what they're allowed to. System logs record every important action, giving you a full audit trail.",
    },
    {
      q: "Can Solaris be customised for my business?",
      a: "Yes. Because NoventraTech builds Solaris in-house, we can add custom modules, reports and integrations on Enterprise plans.",
    },
    {
      q: "Can I try it before I buy?",
      a: "Yes. Book a free demo and we'll walk you through Solaris using workflows from your own business.",
    },
  ];

  return (
    <section id="faq" className="pt-28 pb-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <BrandHeading eyebrow="FAQ" title="Questions, answered" />
        <div className="max-w-3xl mx-auto space-y-3">
          {faqs.map((f, i) => (
            <BlurIn key={f.q} delay={i * 0.04}>
              <details className="group rounded-2xl bg-white border border-slate-200 open:border-[#3D7BFF]/50 open:shadow-lg open:shadow-slate-200/60 transition-all">
                <summary className="flex items-center justify-between gap-4 cursor-pointer list-none p-5 sm:p-6 font-semibold text-[#0A0F1A] [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <span className="shrink-0 w-9 h-9 rounded-full bg-[#F4F6FA] group-open:bg-[#3D7BFF] group-open:text-white text-slate-500 flex items-center justify-center transition-colors">
                    <span className="text-xl leading-none transition-transform duration-300 group-open:rotate-45">+</span>
                  </span>
                </summary>
                <p className="px-5 sm:px-6 pb-6 -mt-1 text-slate-600 leading-relaxed">{f.a}</p>
              </details>
            </BlurIn>
          ))}
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*  14. Final CTA                                                             */
/* -------------------------------------------------------------------------- */

function FinalCTASection() {
  return (
    <section className="pt-28 pb-28">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <BlurIn>
          <div className="relative max-w-6xl mx-auto rounded-[2rem] overflow-hidden bg-white border border-slate-200 px-8 py-16 sm:px-16 sm:py-20 text-center">
            <OrbitLines className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[1100px] h-[1100px] opacity-80" />
            <div className="relative">
              <div className="flex justify-center mb-8">
                <SolarisMark size={64} />
              </div>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold text-[#0A0F1A] leading-tight mb-5 max-w-3xl mx-auto">
                Ready to bring your business into the light?
              </h2>
              <p className="text-slate-600 text-lg max-w-2xl mx-auto mb-10">
                See Solaris ERP running on your own workflows. Book a free, no-obligation demo with our team today.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <BookDemoButton />
              </div>
              <p className="font-label mt-10 text-[11px] uppercase tracking-[0.24em] text-[#8E99AA]">
                Solaris ERP · by NoventraTech
              </p>
            </div>
          </div>
        </BlurIn>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*  Page                                                                      */
/* -------------------------------------------------------------------------- */

export function SolarisLanding() {
  return (
    <HomeMotionProvider>
      <DemoRequestProvider>
      <HeroSection />
      <StackSection className="bg-[#F4F6FA]">
        <HeroStats />
        <AudienceSection />
      </StackSection>
      <StackSection className="bg-white">
        <ProblemsSection />
      </StackSection>
      <StackSection className="bg-[#F4F6FA]">
        <SolutionSection />
      </StackSection>
      <StackSection className="bg-white">
        <WorkflowSection />
      </StackSection>
      <StackSection className="bg-[#F4F6FA]">
        <ModulesSection />
      </StackSection>
      <StackSection className="bg-white">
        <IndustriesSection />
      </StackSection>
      <StackSection className="bg-[#F4F6FA]">
        <ImplementationSection />
      </StackSection>
      <StackSection className="bg-white">
        <TestimonialsSection />
      </StackSection>
      <StackSection className="bg-[#F4F6FA]">
        <ComparisonSection />
      </StackSection>
      <StackSection className="bg-white">
        <PricingSection />
      </StackSection>
      <StackSection className="bg-[#F4F6FA]">
        <TrustedCompanySection />
      </StackSection>
      <StackSection className="bg-white">
        <FAQSection />
      </StackSection>
      <StackSection className="bg-[#F4F6FA]">
        <FinalCTASection />
      </StackSection>
      </DemoRequestProvider>
    </HomeMotionProvider>
  );
}
