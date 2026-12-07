"use client";

import { useState, type ReactNode } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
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
  ExternalLink,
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
  Sun,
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
import { SectionHeading, Highlight as GradientText } from "@/components/ui/SectionHeading";

/* -------------------------------------------------------------------------- */
/*  Config                                                                    */
/* -------------------------------------------------------------------------- */

const DEMO_URL = "https://noventraerp.vercel.app/login";
const CONTACT_URL = "/#contact";

/* -------------------------------------------------------------------------- */
/*  Small building blocks                                                     */
/* -------------------------------------------------------------------------- */

function Reveal({ children, delay = 0, className = "" }: { children: ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.55, delay, ease: "easeOut" }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function PrimaryButton({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link
      href={href}
      className="group inline-flex items-center justify-center px-7 py-4 rounded-xl bg-gradient-to-r from-[#FF6600] to-[#e65c00] text-white font-semibold transition-all duration-300 shadow-[0_8px_25px_-5px_rgba(255,102,0,0.45)] hover:shadow-[0_12px_30px_-5px_rgba(255,102,0,0.6)] hover:-translate-y-0.5"
    >
      {children}
      <ArrowRight className="ml-2 w-5 h-5 transition-transform group-hover:translate-x-1" />
    </Link>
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
      <div className="absolute -inset-4 bg-gradient-to-tr from-[#008080]/25 via-amber-200/30 to-[#FF6600]/25 rounded-[2rem] blur-2xl" />
      <div className="relative rounded-2xl border border-slate-200/80 bg-white shadow-2xl shadow-slate-300/40 overflow-hidden">
        {/* Window bar */}
        <div className="flex items-center gap-2 px-4 py-3 border-b border-slate-100 bg-slate-50/80">
          <span className="w-2.5 h-2.5 rounded-full bg-red-400" />
          <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
          <span className="ml-3 text-[11px] font-mono text-slate-400 truncate">app.solaris-erp / dashboard</span>
        </div>

        <div className="flex">
          {/* Sidebar */}
          <aside className="hidden sm:flex flex-col gap-1 w-40 shrink-0 border-r border-slate-100 p-3 bg-slate-50/50">
            <div className="flex items-center gap-2 px-2 pb-3 mb-1 border-b border-slate-100">
              <span className="w-6 h-6 rounded-lg bg-gradient-to-br from-amber-400 to-[#FF6600] flex items-center justify-center">
                <Sun className="w-3.5 h-3.5 text-white" />
              </span>
              <span className="text-xs font-black text-slate-900 tracking-tight">SOLARIS</span>
            </div>
            {sidebar.map((item) => (
              <div
                key={item.label}
                className={`flex items-center gap-2 px-2 py-1.5 rounded-md text-[11px] font-medium ${
                  item.active ? "bg-[#008080] text-white shadow-sm" : "text-slate-500"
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
                  <div className="text-[10px] text-slate-400 truncate">{kpi.label}</div>
                  <div className="text-sm font-black text-slate-900 mt-0.5 truncate">{kpi.value}</div>
                  <div className={`text-[10px] font-semibold ${kpi.tone}`}>{kpi.delta}</div>
                </div>
              ))}
            </div>

            <div className="rounded-lg border border-slate-100 p-3">
              <div className="flex items-center justify-between mb-2">
                <span className="text-[11px] font-bold text-slate-700">Revenue · last 12 months</span>
                <span className="text-[10px] px-1.5 py-0.5 rounded bg-[#008080]/10 text-[#008080] font-semibold">Live</span>
              </div>
              <div className="flex items-end gap-1.5 h-20">
                {bars.map((h, i) => (
                  <motion.div
                    key={i}
                    initial={{ height: 0 }}
                    animate={{ height: `${h}%` }}
                    transition={{ duration: 0.6, delay: 0.4 + i * 0.04 }}
                    className={`flex-1 rounded-t ${i === bars.length - 2 ? "bg-[#FF6600]" : "bg-gradient-to-t from-[#008080] to-teal-400"}`}
                  />
                ))}
              </div>
            </div>

            <div className="rounded-lg border border-slate-100 divide-y divide-slate-100">
              {[
                { t: "POS #10482 · Walk-in Buyer", s: "Paid · Card", c: "text-emerald-600" },
                { t: "PO-2291 · Supplier received", s: "Stock +240", c: "text-[#008080]" },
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
        className="absolute -top-5 -right-3 sm:-right-6 hidden sm:flex items-center gap-2 bg-white px-3.5 py-2.5 rounded-xl shadow-xl border border-slate-100"
      >
        <span className="p-1.5 rounded-lg bg-emerald-50 text-emerald-600">
          <PackageCheck className="w-4 h-4" />
        </span>
        <div className="text-[11px] leading-tight">
          <div className="font-bold text-slate-900">Stock auto-updated</div>
          <div className="text-slate-500">from every sale</div>
        </div>
      </motion.div>
      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ repeat: Infinity, duration: 5, ease: "easeInOut", delay: 1 }}
        className="absolute -bottom-5 -left-3 sm:-left-6 hidden sm:flex items-center gap-2 bg-white px-3.5 py-2.5 rounded-xl shadow-xl border border-slate-100"
      >
        <span className="p-1.5 rounded-lg bg-orange-50 text-[#FF6600]">
          <ShieldCheck className="w-4 h-4" />
        </span>
        <div className="text-[11px] leading-tight">
          <div className="font-bold text-slate-900">Role-based access</div>
          <div className="text-slate-500">+ full system logs</div>
        </div>
      </motion.div>
    </div>
  );
}

function HeroSection() {
  return (
    <section className="relative pt-32 lg:pt-40 pb-20 lg:pb-28 overflow-hidden bg-gradient-to-b from-amber-50/60 via-white to-slate-50">
      {/* Sun glow + grid */}
      <div aria-hidden className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-40 right-[-10%] w-[640px] h-[640px] rounded-full bg-[radial-gradient(circle,rgba(255,170,60,0.35),rgba(255,102,0,0.08)_45%,transparent_70%)]" />
        <div className="absolute top-1/2 -left-40 w-[480px] h-[480px] rounded-full bg-[#008080]/10 blur-[120px]" />
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{ backgroundImage: "radial-gradient(circle at 1px 1px, #0f172a 1px, transparent 0)", backgroundSize: "32px 32px" }}
        />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid lg:grid-cols-12 gap-14 lg:gap-10 items-center">
          <div className="lg:col-span-6">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/90 border border-amber-200 shadow-sm mb-6"
            >
              <Sun className="w-4 h-4 text-[#FF6600]" />
              <span className="text-xs sm:text-sm font-semibold text-slate-800">
                Solaris ERP <span className="text-slate-400 font-normal">by NoventraTech</span>
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl sm:text-5xl lg:text-[3.6rem] font-black tracking-tight text-slate-900 leading-[1.08] mb-6"
            >
              Run your whole business from <GradientText>one bright command center</GradientText>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-base sm:text-lg text-slate-600 leading-relaxed mb-8 max-w-xl"
            >
              Solaris ERP connects sales &amp; POS, inventory, purchasing, CRM, HR &amp; payroll, finance and reporting in
              one cloud platform, so every team works from the same live numbers.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-4 mb-10"
            >
              <PrimaryButton href={CONTACT_URL}>Book a Free Demo</PrimaryButton>
              <a
                href={DEMO_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center px-7 py-4 rounded-xl bg-white border border-slate-200 text-slate-800 font-semibold shadow-sm hover:border-slate-300 hover:shadow-md hover:-translate-y-0.5 transition-all"
              >
                Open Live Product
                <ExternalLink className="ml-2 w-4 h-4 text-[#008080]" />
              </a>
            </motion.div>

            <motion.ul
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.45 }}
              className="flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium text-slate-600"
            >
              {["10+ integrated modules", "Cloud-based, any device", "Multi-currency"].map((t) => (
                <li key={t} className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-[#008080]" />
                  {t}
                </li>
              ))}
            </motion.ul>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-6"
          >
            <DashboardMockup />
          </motion.div>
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
    <section id="who-its-for" className="py-24 bg-slate-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Who Solaris is for"
          title={<>Built for businesses that have <GradientText>outgrown spreadsheets</GradientText></>}
          description="Solaris ERP suits growing companies that sell, stock, buy and employ, and need it all to add up."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {audiences.map((a, i) => (
            <Reveal key={a.title} delay={i * 0.08}>
              <div className="group h-full p-6 rounded-2xl bg-white border border-slate-200/80 hover:border-[#008080]/40 hover:shadow-xl hover:shadow-slate-200/60 hover:-translate-y-1 transition-all duration-300">
                <div className="w-12 h-12 rounded-xl bg-[#008080]/10 text-[#008080] flex items-center justify-center mb-5 group-hover:bg-[#008080] group-hover:text-white transition-colors">
                  <a.icon className="w-6 h-6" />
                </div>
                <h3 className="font-bold text-slate-900 mb-2">{a.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{a.text}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.2} className="mt-10 flex flex-wrap items-center justify-center gap-3">
          <span className="text-sm font-semibold text-slate-500 mr-1">Made for:</span>
          {roles.map((r) => (
            <span key={r} className="px-4 py-1.5 rounded-full bg-white border border-slate-200 text-sm font-medium text-slate-700">
              {r}
            </span>
          ))}
        </Reveal>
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
    <section id="problems" className="py-24 bg-slate-950 relative overflow-hidden">
      <div aria-hidden className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] rounded-full bg-[#FF6600]/10 blur-[140px]" />
      </div>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
        <SectionHeading
          dark
          eyebrow="The problem"
          title="Growing businesses run into the same walls"
          description="If any of these sound familiar, your tools are slowing you down."
        />
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {problems.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.06}>
              <div className="h-full p-6 rounded-2xl bg-white/[0.03] border border-white/10 hover:border-[#FF6600]/40 hover:bg-white/[0.05] transition-colors">
                <div className="w-11 h-11 rounded-xl bg-[#FF6600]/15 text-[#FF8533] flex items-center justify-center mb-4">
                  <p.icon className="w-5 h-5" />
                </div>
                <h3 className="font-bold text-white mb-2">{p.title}</h3>
                <p className="text-sm text-slate-400 leading-relaxed">{p.text}</p>
              </div>
            </Reveal>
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
    <section id="solution" className="py-24 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 lg:sticky lg:top-32">
            <SectionHeading
              align="left"
              eyebrow="The Solaris solution"
              title={<>Everything connected. <GradientText>Nothing lost.</GradientText></>}
              description="Solaris ERP replaces scattered tools with one platform that covers the entire business, from the first lead to the final report."
            />
            <Reveal delay={0.1}>
              <div className="rounded-2xl bg-gradient-to-br from-[#008080] to-teal-800 p-6 text-white shadow-xl shadow-teal-900/20">
                <div className="flex items-center gap-3 mb-4">
                  <Sparkles className="w-5 h-5 text-amber-300" />
                  <span className="font-bold">What changes on day one</span>
                </div>
                <ul className="space-y-3 text-sm text-teal-50">
                  {[
                    "Every team logs in to the same system",
                    "Stock moves the moment something is sold or received",
                    "Owners see today's numbers today, not next month",
                  ].map((t) => (
                    <li key={t} className="flex gap-2.5">
                      <Check className="w-4 h-4 mt-0.5 text-amber-300 shrink-0" />
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-7 grid sm:grid-cols-2 gap-5">
            {benefits.map((b, i) => (
              <Reveal key={b.title} delay={i * 0.06}>
                <div className="h-full p-6 rounded-2xl border border-slate-200/80 bg-slate-50/50 hover:bg-white hover:shadow-lg hover:border-slate-300 transition-all">
                  <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-amber-100 to-orange-100 text-[#FF6600] flex items-center justify-center mb-4">
                    <b.icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-bold text-slate-900 mb-2">{b.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{b.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*  5. Connected workflow                                                     */
/* -------------------------------------------------------------------------- */

function WorkflowSection() {
  const steps = [
    { icon: Target, module: "CRM", title: "Capture the lead", text: "Leads, campaigns and lead tracking" },
    { icon: Receipt, module: "Sales", title: "Quote & sell", text: "Quotations become orders or POS sales" },
    { icon: Boxes, module: "Inventory", title: "Stock adjusts", text: "Warehouse stock updates instantly" },
    { icon: Truck, module: "Purchasing", title: "Restock", text: "Purchase from suppliers, track lots" },
    { icon: Wallet, module: "Finance", title: "Money posts", text: "Payments, accounts and transactions" },
    { icon: UserCog, module: "HRM", title: "People get paid", text: "Commissions, KPIs and payroll" },
    { icon: BarChart3, module: "Reports", title: "You decide", text: "Live reports across the business" },
  ];

  return (
    <section id="workflow" className="py-24 bg-gradient-to-b from-slate-50 to-white overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Connected workflow"
          title={<>One action. <GradientText>Every department updated.</GradientText></>}
          description="In Solaris, data flows from one module to the next on its own, so nobody has to re-enter it."
        />

        <div className="relative">
          <div aria-hidden className="hidden lg:block absolute top-8 left-[7%] right-[7%] h-0.5 bg-gradient-to-r from-[#008080] via-amber-400 to-[#FF6600] opacity-40" />
          <motion.div
            aria-hidden
            className="hidden lg:block absolute top-[29px] w-3 h-3 rounded-full bg-[#FF6600] shadow-[0_0_12px_4px_rgba(255,102,0,0.5)]"
            animate={{ left: ["7%", "93%"] }}
            transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
          />
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-6 lg:gap-4">
            {steps.map((s, i) => (
              <Reveal key={s.title} delay={i * 0.07} className="flex flex-col items-center text-center">
                <div className="relative z-10 w-16 h-16 rounded-2xl bg-white border-2 border-slate-100 shadow-lg shadow-slate-200/70 flex items-center justify-center text-[#008080] mb-4">
                  <s.icon className="w-7 h-7" />
                  <span className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-[#FF6600] text-white text-[11px] font-bold flex items-center justify-center">
                    {i + 1}
                  </span>
                </div>
                <span className="text-[10px] font-bold uppercase tracking-widest text-[#FF6600] mb-1">{s.module}</span>
                <h3 className="font-bold text-slate-900 text-sm mb-1">{s.title}</h3>
                <p className="text-xs text-slate-500 leading-relaxed">{s.text}</p>
              </Reveal>
            ))}
          </div>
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

function ModulesSection() {
  const [active, setActive] = useState(0);
  const mod = MODULES[active];

  return (
    <section id="modules" className="py-24 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Modules"
          title={<>{MODULES.length} modules. <GradientText>One login.</GradientText></>}
          description="Start with the modules you need today and switch on more as you grow."
        />

        <div className="grid lg:grid-cols-12 gap-8">
          <div className="lg:col-span-4 flex lg:flex-col gap-2 overflow-x-auto pb-2 lg:pb-0 -mx-4 px-4 lg:mx-0 lg:px-0" role="tablist">
            {MODULES.map((m, i) => (
              <button
                key={m.name}
                role="tab"
                aria-selected={active === i}
                onClick={() => setActive(i)}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl text-left text-sm font-semibold whitespace-nowrap transition-all shrink-0 ${
                  active === i
                    ? "bg-slate-900 text-white shadow-lg"
                    : "text-slate-600 hover:bg-slate-100"
                }`}
              >
                <m.icon className={`w-4.5 h-4.5 shrink-0 ${active === i ? "text-amber-300" : "text-[#008080]"}`} />
                {m.name}
              </button>
            ))}
          </div>

          <div className="lg:col-span-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={mod.name}
                initial={{ opacity: 0, x: 16 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -16 }}
                transition={{ duration: 0.25 }}
                className="h-full rounded-3xl border border-slate-200 bg-gradient-to-br from-slate-50 to-white p-8 sm:p-10 relative overflow-hidden"
              >
                <div aria-hidden className="absolute -top-20 -right-20 w-64 h-64 rounded-full bg-[radial-gradient(circle,rgba(255,170,60,0.25),transparent_70%)]" />
                <div className="relative">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#008080] to-teal-700 text-white flex items-center justify-center mb-6 shadow-lg shadow-teal-900/20">
                    <mod.icon className="w-7 h-7" />
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-black text-slate-900 mb-2">{mod.name}</h3>
                  <p className="text-slate-600 mb-8">{mod.tagline}</p>
                  <ul className="grid sm:grid-cols-2 gap-3">
                    {mod.features.map((f) => (
                      <li key={f} className="flex items-start gap-2.5 p-3 rounded-xl bg-white border border-slate-100">
                        <CheckCircle2 className="w-5 h-5 text-[#008080] shrink-0" />
                        <span className="text-sm font-medium text-slate-700">{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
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
    <section id="industries" className="py-24 bg-slate-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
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
              className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold border transition-all ${
                active === i
                  ? "bg-[#008080] text-white border-[#008080] shadow-md shadow-teal-900/20"
                  : "bg-white text-slate-700 border-slate-200 hover:border-[#008080]/40"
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
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25 }}
            className="max-w-5xl mx-auto grid md:grid-cols-2 gap-5"
          >
            <div className="p-8 rounded-3xl bg-white border border-slate-200">
              <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-red-500 mb-4">
                <TriangleAlert className="w-4 h-4" /> The challenge
              </span>
              <p className="text-lg text-slate-700 leading-relaxed">{ind.challenge}</p>
            </div>
            <div className="p-8 rounded-3xl bg-gradient-to-br from-[#008080] to-teal-800 text-white">
              <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-amber-300 mb-4">
                <Sun className="w-4 h-4" /> With Solaris
              </span>
              <p className="text-lg leading-relaxed text-teal-50 mb-6">{ind.solution}</p>
              <div className="flex flex-wrap gap-2">
                {ind.modules.map((m) => (
                  <span key={m} className="px-3 py-1 rounded-full bg-white/15 text-xs font-semibold">
                    {m}
                  </span>
                ))}
              </div>
            </div>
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
    <section id="implementation" className="py-24 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="How implementation works"
          title={<>From sign-up to go-live, <GradientText>we handle the heavy lifting</GradientText></>}
          description="Our team implements Solaris with you, so your business keeps running while it switches over."
        />

        <div className="max-w-4xl mx-auto relative">
          <div aria-hidden className="absolute left-6 sm:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-[#008080] via-amber-400 to-[#FF6600] opacity-30 sm:-translate-x-1/2" />
          <div className="space-y-10">
            {steps.map((s, i) => (
              <Reveal key={s.title} delay={i * 0.06}>
                <div className={`relative flex items-start gap-6 sm:gap-0 ${i % 2 ? "sm:flex-row-reverse" : ""}`}>
                  <div className={`hidden sm:block sm:w-1/2 ${i % 2 ? "sm:pl-12" : "sm:pr-12 sm:text-right"}`}>
                    <StepCard step={i + 1} title={s.title} text={s.text} />
                  </div>
                  <div className="relative z-10 shrink-0 w-12 h-12 rounded-2xl bg-white border-2 border-[#008080]/30 shadow-md flex items-center justify-center text-[#008080] sm:absolute sm:left-1/2 sm:-translate-x-1/2">
                    <s.icon className="w-5 h-5" />
                  </div>
                  <div className="sm:hidden flex-1">
                    <StepCard step={i + 1} title={s.title} text={s.text} />
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function StepCard({ step, title, text }: { step: number; title: string; text: string }) {
  return (
    <div className="p-5 rounded-2xl border border-slate-200/80 bg-slate-50/60">
      <span className="text-xs font-bold text-[#FF6600] tracking-widest">STEP {String(step).padStart(2, "0")}</span>
      <h3 className="font-bold text-slate-900 mt-1 mb-1.5">{title}</h3>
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
    <section id="testimonials" className="py-24 bg-slate-950 relative overflow-hidden">
      <div aria-hidden className="absolute inset-0 pointer-events-none">
        <div className="absolute -bottom-40 right-0 w-[600px] h-[600px] rounded-full bg-[#008080]/20 blur-[140px]" />
        <div className="absolute -top-20 left-0 w-[400px] h-[400px] rounded-full bg-[#FF6600]/10 blur-[120px]" />
      </div>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
        <SectionHeading dark eyebrow="Proof" title="What teams say after switching to Solaris" />

        <div className="grid md:grid-cols-3 gap-5">
          {TESTIMONIALS.map((t, i) => (
            <Reveal key={i} delay={i * 0.08}>
              <figure className="h-full flex flex-col p-7 rounded-2xl bg-white/[0.04] border border-white/10">
                <Quote className="w-8 h-8 text-amber-300/80 mb-5" />
                <blockquote className="text-slate-200 leading-relaxed flex-1">&ldquo;{t.quote}&rdquo;</blockquote>
                <figcaption className="mt-6 pt-5 border-t border-white/10 flex items-center gap-3">
                  <span className="w-10 h-10 rounded-full bg-gradient-to-br from-[#008080] to-[#FF6600] flex items-center justify-center text-white text-sm font-bold">
                    {t.role
                      .split(" ")
                      .map((w) => w[0])
                      .join("")
                      .slice(0, 2)}
                  </span>
                  <div>
                    <div className="text-sm font-bold text-white">{t.role}</div>
                    <div className="text-xs text-slate-400">{t.company}</div>
                  </div>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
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
      <Check className={`w-5 h-5 mx-auto ${highlight ? "text-white" : "text-emerald-500"}`} aria-label="Yes" />
    ) : v === "partial" ? (
      <Minus className="w-5 h-5 mx-auto text-amber-500" aria-label="Partial" />
    ) : (
      <X className="w-5 h-5 mx-auto text-slate-300" aria-label="No" />
    );

  return (
    <section id="compare" className="py-24 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Competitive alternatives"
          title={<>Why teams choose Solaris over <GradientText>the alternatives</GradientText></>}
          description="Spreadsheets are cheap but chaotic. Legacy enterprise ERPs are powerful but slow and costly. Solaris gives you the power without the weight."
        />

        <Reveal className="max-w-5xl mx-auto overflow-x-auto">
          <table className="w-full min-w-[640px] border-separate border-spacing-0 text-sm">
            <thead>
              <tr>
                <th className="text-left p-4 font-semibold text-slate-500 w-[40%]">Capability</th>
                <th className="p-4 font-semibold text-slate-700">Spreadsheets &amp; separate apps</th>
                <th className="p-4 font-semibold text-slate-700">Legacy enterprise ERP</th>
                <th className="p-4 font-bold text-white bg-[#008080] rounded-t-2xl">
                  <span className="inline-flex items-center gap-1.5">
                    <Sun className="w-4 h-4 text-amber-300" /> Solaris ERP
                  </span>
                </th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r, i) => (
                <tr key={r.label} className={i % 2 ? "" : "bg-slate-50"}>
                  <td className="p-4 font-medium text-slate-800 rounded-l-xl">{r.label}</td>
                  <td className="p-4 text-center">{renderCell(r.sheets)}</td>
                  <td className="p-4 text-center">{renderCell(r.legacy)}</td>
                  <td className={`p-4 text-center bg-[#008080] ${i === rows.length - 1 ? "rounded-b-2xl" : ""}`}>
                    {renderCell(r.solaris, true)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </Reveal>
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
    <section id="pricing" className="py-24 bg-gradient-to-b from-slate-50 to-amber-50/40">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Pricing"
          title="Simple plans that grow with you"
          description="Pay for what you use. Every plan includes setup help, training and regular updates."
        />

        <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto items-stretch">
          {PLANS.map((p, i) => (
            <Reveal key={p.name} delay={i * 0.08} className="h-full">
              <div
                className={`relative h-full flex flex-col p-8 rounded-3xl border transition-all ${
                  p.highlighted
                    ? "bg-slate-950 text-white border-slate-900 shadow-2xl shadow-slate-900/30 md:-translate-y-3"
                    : "bg-white border-slate-200 hover:shadow-xl"
                }`}
              >
                {p.highlighted && (
                  <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-gradient-to-r from-amber-400 to-[#FF6600] text-white text-xs font-bold shadow-md">
                    Most popular
                  </span>
                )}
                <h3 className={`text-lg font-bold ${p.highlighted ? "text-amber-300" : "text-slate-900"}`}>{p.name}</h3>
                <p className={`text-sm mt-1.5 mb-6 ${p.highlighted ? "text-slate-400" : "text-slate-500"}`}>{p.description}</p>
                <div className="flex items-baseline gap-1.5 mb-7">
                  <span className="text-4xl font-black tracking-tight">{p.price}</span>
                  <span className={`text-sm ${p.highlighted ? "text-slate-400" : "text-slate-500"}`}>/ {p.period}</span>
                </div>
                <ul className="space-y-3 mb-8 flex-1">
                  {p.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5 text-sm">
                      <CheckCircle2 className={`w-5 h-5 shrink-0 ${p.highlighted ? "text-amber-300" : "text-[#008080]"}`} />
                      <span className={p.highlighted ? "text-slate-200" : "text-slate-700"}>{f}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  href={CONTACT_URL}
                  className={`inline-flex items-center justify-center px-6 py-3.5 rounded-xl font-semibold transition-all ${
                    p.highlighted
                      ? "bg-gradient-to-r from-[#FF6600] to-[#e65c00] text-white shadow-lg shadow-orange-500/30 hover:-translate-y-0.5"
                      : "bg-slate-100 text-slate-900 hover:bg-slate-200"
                  }`}
                >
                  Get a quote <ArrowRight className="ml-2 w-4 h-4" />
                </Link>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*  12. Trusted company                                                       */
/* -------------------------------------------------------------------------- */

function TrustedCompanySection() {
  const stats = [
    { value: "250+", label: "Projects delivered" },
    { value: "120+", label: "Happy clients" },
    { value: "15+", label: "Countries served" },
    { value: "45+", label: "Senior engineers" },
  ];

  return (
    <section id="trusted" className="py-24 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto rounded-[2rem] border border-slate-200 bg-gradient-to-br from-slate-50 via-white to-teal-50/50 p-8 sm:p-12 lg:p-14 grid lg:grid-cols-2 gap-12 items-center">
          <Reveal>
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#FF6600] mb-4">
              <span className="h-px w-6 bg-[#FF6600]/50" />
              Trusted company
            </span>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-slate-900 leading-tight mb-5">
              Built and backed by <GradientText>NoventraTech</GradientText>
            </h2>
            <p className="text-slate-600 leading-relaxed mb-6">
              Solaris ERP is designed, built and supported by NoventraTech, a software engineering company that has delivered
              SaaS platforms, POS systems and enterprise software for businesses around the world. When you choose Solaris, you
              get a real engineering team behind your ERP.
            </p>
            <ul className="space-y-2.5">
              {["In-house product & engineering team", "Local onboarding and support", "Continuous updates & new features"].map((t) => (
                <li key={t} className="flex items-center gap-2.5 text-sm font-medium text-slate-700">
                  <CheckCircle2 className="w-5 h-5 text-[#008080]" /> {t}
                </li>
              ))}
            </ul>
          </Reveal>

          <div className="grid grid-cols-2 gap-4">
            {stats.map((s, i) => (
              <Reveal key={s.label} delay={i * 0.08}>
                <div className="p-6 rounded-2xl bg-white border border-slate-200/80 shadow-sm text-center">
                  <div className="text-3xl sm:text-4xl font-black bg-gradient-to-br from-[#008080] to-[#FF6600] bg-clip-text text-transparent">
                    {s.value}
                  </div>
                  <div className="text-sm font-medium text-slate-600 mt-1">{s.label}</div>
                </div>
              </Reveal>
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
    <section id="faq" className="py-24 bg-slate-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow="FAQ" title="Questions, answered" />
        <div className="max-w-3xl mx-auto space-y-3">
          {faqs.map((f, i) => (
            <Reveal key={f.q} delay={i * 0.04}>
              <details className="group rounded-2xl bg-white border border-slate-200 open:border-[#008080]/40 open:shadow-lg open:shadow-slate-200/60 transition-all">
                <summary className="flex items-center justify-between gap-4 cursor-pointer list-none p-5 sm:p-6 font-semibold text-slate-900 [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <span className="shrink-0 w-8 h-8 rounded-full bg-slate-100 group-open:bg-[#008080] group-open:text-white text-slate-500 flex items-center justify-center transition-colors">
                    <span className="text-lg leading-none group-open:rotate-45 transition-transform">+</span>
                  </span>
                </summary>
                <p className="px-5 sm:px-6 pb-6 -mt-1 text-slate-600 leading-relaxed">{f.a}</p>
              </details>
            </Reveal>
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
    <section className="py-24 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="relative max-w-6xl mx-auto rounded-[2rem] overflow-hidden bg-slate-950 px-8 py-16 sm:px-16 sm:py-20 text-center">
            <div aria-hidden className="absolute inset-0 pointer-events-none">
              <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[700px] h-[700px] rounded-full bg-[radial-gradient(circle,rgba(255,170,60,0.35),rgba(255,102,0,0.12)_40%,transparent_70%)]" />
              <div className="absolute bottom-0 left-0 w-80 h-80 rounded-full bg-[#008080]/30 blur-[100px]" />
            </div>
            <div className="relative">
              <Sun className="w-12 h-12 text-amber-300 mx-auto mb-6" />
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white tracking-tight leading-tight mb-5 max-w-3xl mx-auto">
                Ready to bring your business into the light?
              </h2>
              <p className="text-slate-300 text-lg max-w-2xl mx-auto mb-10">
                See Solaris ERP running on your own workflows. Book a free, no-obligation demo with our team today.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <PrimaryButton href={CONTACT_URL}>Book a Free Demo</PrimaryButton>
                <a
                  href={DEMO_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center px-7 py-4 rounded-xl border border-white/20 text-white font-semibold hover:bg-white/10 transition-colors"
                >
                  Open Live Product <ExternalLink className="ml-2 w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*  Page                                                                      */
/* -------------------------------------------------------------------------- */

export function SolarisLanding() {
  return (
    <>
      <HeroSection />
      <AudienceSection />
      <ProblemsSection />
      <SolutionSection />
      <WorkflowSection />
      <ModulesSection />
      <IndustriesSection />
      <ImplementationSection />
      <TestimonialsSection />
      <ComparisonSection />
      <PricingSection />
      <TrustedCompanySection />
      <FAQSection />
      <FinalCTASection />
    </>
  );
}
