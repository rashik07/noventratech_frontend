"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, CheckCircle2, GraduationCap, ShoppingBag, Store, Sun, Users, type LucideIcon } from "lucide-react";
import { SectionHeading, Highlight } from "@/components/ui/SectionHeading";
import { PRODUCTS } from "@/lib/products";

const ICONS: Record<string, LucideIcon> = {
  NovenPOS: Store,
  EIMS: GraduationCap,
  NovenHRM: Users,
  NovenCommerce: ShoppingBag,
};

export function Products() {
  const [flagship, ...others] = PRODUCTS;

  return (
    <section id="products" className="py-24 bg-slate-50 border-y border-slate-200/70 relative overflow-hidden">
      <div className="container mx-auto px-4 md:px-8 relative">
        <SectionHeading
          eyebrow="Our products"
          title={<>Ready-made software, <Highlight>ready to launch</Highlight></>}
          description="Proven products we build and support in-house. Go live in weeks, then customise as you grow."
        />

        <div className="grid lg:grid-cols-12 gap-5">
          {/* Flagship */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7"
          >
            <Link
              href={flagship.href}
              className="group relative flex flex-col h-full overflow-hidden rounded-3xl bg-slate-950 p-8 sm:p-10 text-white shadow-xl shadow-slate-900/20"
            >
              <div aria-hidden className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-[radial-gradient(circle,rgba(255,170,60,0.4),rgba(255,102,0,0.1)_45%,transparent_70%)] transition-transform duration-700 group-hover:scale-110" />
              <div aria-hidden className="absolute -bottom-32 -left-20 w-80 h-80 rounded-full bg-[#008080]/30 blur-[100px]" />

              <div className="relative flex-1">
                <div className="flex items-center gap-3 mb-6">
                  <span className="w-11 h-11 rounded-xl bg-gradient-to-br from-amber-400 to-[#FF6600] flex items-center justify-center shadow-lg shadow-orange-500/30">
                    <Sun className="w-6 h-6 text-white" />
                  </span>
                  <span className="text-xs font-bold uppercase tracking-[0.18em] text-amber-300">{flagship.category}</span>
                </div>
                <h3 className="text-3xl sm:text-4xl font-black tracking-tight mb-3">{flagship.name}</h3>
                <p className="text-slate-300 text-lg max-w-md mb-8">
                  Run sales, stock, purchasing, CRM, HR and finance from one cloud platform, with live numbers for every team.
                </p>
                <ul className="grid grid-cols-2 sm:grid-cols-3 gap-x-4 gap-y-2.5 mb-10">
                  {flagship.highlights.map((h) => (
                    <li key={h} className="flex items-center gap-2 text-sm text-slate-200">
                      <CheckCircle2 className="w-4 h-4 text-amber-300 shrink-0" />
                      {h}
                    </li>
                  ))}
                </ul>
              </div>

              <span className="relative inline-flex items-center self-start px-6 py-3 rounded-xl bg-gradient-to-r from-[#FF6600] to-[#e65c00] font-semibold shadow-lg shadow-orange-500/30 group-hover:-translate-y-0.5 transition-transform">
                Explore Solaris ERP
                <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </span>
            </Link>
          </motion.div>

          {/* Other products */}
          <div className="lg:col-span-5 grid sm:grid-cols-2 gap-5">
            {others.map((p, i) => {
              const Icon = ICONS[p.name] ?? Store;
              return (
                <motion.div
                  key={p.name}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: 0.1 + i * 0.07 }}
                >
                  <Link
                    href={p.href}
                    className="group flex flex-col h-full p-6 rounded-2xl bg-white border border-slate-200 hover:border-[#008080]/40 hover:shadow-xl hover:shadow-slate-200/70 hover:-translate-y-1 transition-all duration-300"
                  >
                    <div className="flex items-start justify-between mb-5">
                      <span className="w-11 h-11 rounded-xl bg-[#008080]/10 text-[#008080] flex items-center justify-center group-hover:bg-[#008080] group-hover:text-white transition-colors">
                        <Icon className="w-5 h-5" />
                      </span>
                      <ArrowUpRight className="w-5 h-5 text-slate-300 group-hover:text-[#FF6600] transition-colors" />
                    </div>
                    <span className="text-[11px] font-bold uppercase tracking-widest text-[#FF6600] mb-1">{p.category}</span>
                    <h3 className="text-lg font-bold text-slate-900 group-hover:text-[#008080] transition-colors">{p.name}</h3>
                    <p className="text-sm text-slate-600 mt-1.5 leading-relaxed">{p.description}</p>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
