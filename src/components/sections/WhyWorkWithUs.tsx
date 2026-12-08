"use client";

import { motion } from "framer-motion";
import {
  Rocket,
  ShieldCheck,
  Zap,
  Users,
  Headphones,
  CheckCircle2,
  ArrowRight,
  Code2,
  TrendingUp,
} from "lucide-react";
import Link from "next/link";
import { SectionHeading, Highlight } from "@/components/ui/SectionHeading";
import { FocusWords } from "@/components/motion";

const keyPillars = [
  {
    id: "expertise",
    icon: Code2,
    title: "Elite Engineering & Modern Stack",
    description:
      "We build robust, maintainable, and high-performance software using battle-tested modern frameworks like Next.js, React, Node.js, and cloud-native services.",
    badge: "Tech Excellence",
    color: "from-teal-500/10 to-teal-500/5",
    accentColor: "text-[#008080]",
    borderColor: "hover:border-[#008080]/30",
    iconBg: "bg-[#008080]/10",
  },
  {
    id: "velocity",
    icon: Rocket,
    title: "Rapid Agile Velocity & On-Time Delivery",
    description:
      "Iterative sprint cycles with fast turnaround times, continuous feedback loops, and bi-weekly milestone demos ensure your project launches on schedule without surprises.",
    badge: "Fast Turnaround",
    color: "from-orange-500/10 to-orange-500/5",
    accentColor: "text-[#FF6600]",
    borderColor: "hover:border-[#FF6600]/30",
    iconBg: "bg-[#FF6600]/10",
  },
  {
    id: "security",
    icon: ShieldCheck,
    title: "Enterprise-Grade Security & Reliability",
    description:
      "Security by design with OWASP best practices, automated testing suites, data privacy compliance, and rigorous code audits safeguarding every release.",
    badge: "Security-First",
    color: "from-teal-500/10 to-teal-500/5",
    accentColor: "text-[#008080]",
    borderColor: "hover:border-[#008080]/30",
    iconBg: "bg-[#008080]/10",
  },
  {
    id: "transparency",
    icon: Users,
    title: "Direct Collaboration & Full Transparency",
    description:
      "Work directly with senior engineers and product managers. Transparent progress tracking, open Slack channels, and zero hidden costs keep you fully in control.",
    badge: "Client-Centric",
    color: "from-orange-500/10 to-orange-500/5",
    accentColor: "text-[#FF6600]",
    borderColor: "hover:border-[#FF6600]/30",
    iconBg: "bg-[#FF6600]/10",
  },
  {
    id: "scalability",
    icon: TrendingUp,
    title: "Future-Proof Architecture & Scalability",
    description:
      "Engineered to scale from your first 1,000 users to millions seamlessly with modular microservices, optimized database schemas, and cloud resilience.",
    badge: "Built to Scale",
    color: "from-teal-500/10 to-teal-500/5",
    accentColor: "text-[#008080]",
    borderColor: "hover:border-[#008080]/30",
    iconBg: "bg-[#008080]/10",
  },
  {
    id: "support",
    icon: Headphones,
    title: "Dedicated 24/7 Post-Launch Support",
    description:
      "Our partnership doesn't end at deployment. We provide continuous monitoring, uptime guarantees, proactive security patches, and ongoing performance tuning.",
    badge: "Long-term Partner",
    color: "from-orange-500/10 to-orange-500/5",
    accentColor: "text-[#FF6600]",
    borderColor: "hover:border-[#FF6600]/30",
    iconBg: "bg-[#FF6600]/10",
  },
];

const metrics = [
  { value: "99.4%", label: "On-Time Project Delivery", subtext: "Strict adherence to milestones" },
  { value: "98%", label: "Client Retention Rate", subtext: "Long-term client partnerships" },
  { value: "50+", label: "Successful Products Built", subtext: "Across diverse global industries" },
  { value: "24/7", label: "Proactive Monitoring & SLA", subtext: "Round-the-clock reliability" },
];

const advantages = [
  {
    noventra: "Dedicated Senior Engineering Squad",
    others: "Junior outsourced freelancers",
  },
  {
    noventra: "100% Full IP & Code Ownership",
    others: "Vendor lock-in & proprietary restrictions",
  },
  {
    noventra: "Transparent Sprint Milestones & Weekly Demos",
    others: "Opaque development & surprise delays",
  },
  {
    noventra: "Modern Cloud-Native & Scalable Stack",
    others: "Outdated legacy templates & boilerplate",
  },
];

export function WhyWorkWithUs() {
  return (
    <section id="why-us" className="pt-28 pb-24 relative overflow-hidden">
      <div aria-hidden className="absolute inset-0 grid-texture pointer-events-none" />
      {/* Background Decorative Accents */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#008080]/5 rounded-full blur-3xl pointer-events-none -z-10" />
      <div className="absolute bottom-10 right-1/4 w-96 h-96 bg-[#FF6600]/5 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="container mx-auto px-4 md:px-8 relative z-10">
        <SectionHeading
          eyebrow="Why work with us"
          title={<>Your trusted partner in <Highlight>engineering excellence</Highlight></>}
          description="We combine senior engineering, business sense and agile speed to turn ambitious ideas into secure, scalable digital products."
        />

        {/* Feature Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 mb-16">
          {keyPillars.map((pillar, index) => {
            const Icon = pillar.icon;
            return (
              <motion.div
                key={pillar.id}
                initial={{ opacity: 0, y: 28, filter: "blur(8px)" }}
                whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.7, delay: (index % 3) * 0.1, ease: [0.22, 1, 0.36, 1] }}
                className={`group relative bg-white p-7 rounded-2xl border border-slate-200/80 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between ${pillar.borderColor}`}
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <div
                      className={`w-13 h-13 rounded-xl flex items-center justify-center ${pillar.iconBg} ${pillar.accentColor} transition-transform duration-300 group-hover:scale-110 p-3`}
                    >
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 bg-slate-100 px-2.5 py-1 rounded-full border border-slate-200">
                      {pillar.badge}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-[#008080] transition-colors">
                    {pillar.title}
                  </h3>

                  <p className="text-slate-600 text-sm leading-relaxed mb-4">
                    {pillar.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-100 flex items-center text-xs font-semibold text-slate-500 group-hover:text-[#008080] transition-colors">
                  <span>Guaranteed Standard</span>
                  <CheckCircle2 className="w-4 h-4 ml-auto text-[#008080]" />
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Stats & Trust Metrics Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-white rounded-2xl border border-slate-200/80 p-8 md:p-10 shadow-sm mb-16"
        >
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 divide-y md:divide-y-0 md:divide-x divide-slate-100">
            {metrics.map((metric, idx) => (
              <div
                key={idx}
                className={`text-center ${idx > 0 ? "pt-6 md:pt-0" : ""}`}
              >
                <div className="text-3xl md:text-4xl font-extrabold text-[#008080] mb-1.5 tracking-tight">
                  {metric.value}
                </div>
                <div className="text-sm font-bold text-slate-800 mb-1">
                  {metric.label}
                </div>
                <div className="text-xs text-slate-500">{metric.subtext}</div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Comparison / The Noventra Advantage Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-white text-slate-900 rounded-3xl p-8 md:p-12 border border-slate-200 shadow-xl shadow-slate-200/60 relative overflow-hidden"
        >
          {/* Subtle Glow inside dark card */}
          <div className="absolute inset-0 grid-texture pointer-events-none" />
          <div className="absolute top-0 right-0 w-80 h-80 bg-[#008080]/10 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-[#FF6600]/10 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 flex flex-col lg:flex-row gap-10 items-center justify-between">
            <div className="max-w-xl">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#FF6600] mb-3">
                <Zap className="w-4 h-4 text-[#FF6600]" />
                The Noventra Advantage
              </span>
              <h3 className="text-2xl md:text-3xl font-bold mb-4 text-slate-900">
                How We Deliver More Value Than Traditional Agencies
              </h3>
              <FocusWords className="text-slate-600 text-base md:text-lg leading-relaxed mb-6" text="From initial scoping to long-term scaling, we operate as an extension of your in-house team with radical transparency, dedicated engineering focus, and guaranteed IP ownership." />

              <div className="flex flex-wrap gap-4">
                <Link
                  href="/#contact"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#FF6600] hover:bg-[#e65c00] text-white font-semibold text-sm transition-all shadow-lg shadow-[#FF6600]/20"
                >
                  <span>Start Your Project</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/#services"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white hover:bg-slate-50 text-slate-800 font-semibold text-sm border border-slate-200 transition-all hover:border-[#008080]/40"
                >
                  <span>Explore Services</span>
                </Link>
              </div>
            </div>

            {/* Differentiator Comparison Rows */}
            <div className="w-full lg:max-w-md bg-slate-50/80 border border-slate-200 rounded-2xl p-6 backdrop-blur-md">
              <h4 className="text-sm font-semibold uppercase tracking-wider text-slate-500 mb-4 pb-2 border-b border-slate-200">
                NoventraTech vs. Traditional Agencies
              </h4>
              <div className="space-y-4">
                {advantages.map((item, index) => (
                  <div key={index} className="flex items-start gap-3 text-xs md:text-sm">
                    <div className="mt-0.5 rounded-full bg-[#008080]/15 text-[#008080] p-1 shrink-0">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                    </div>
                    <div>
                      <span className="font-semibold text-slate-900 block">
                        {item.noventra}
                      </span>
                      <span className="text-slate-500 text-xs line-through opacity-80 block mt-0.5">
                        {item.others}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

