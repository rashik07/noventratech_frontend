"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { motion, useMotionValueEvent, useScroll, useTransform } from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  GraduationCap,
  ShoppingBag,
  Store,
  Sun,
  Users,
  type LucideIcon,
} from "lucide-react";
import { SectionHeading, Highlight } from "@/components/ui/SectionHeading";
import { BlurIn } from "@/components/motion";
import { PRODUCTS, type Product } from "@/lib/products";

const ICONS: Record<string, LucideIcon> = {
  "Solaris ERP": Sun,
  NovenPOS: Store,
  EIMS: GraduationCap,
  NovenHRM: Users,
  NovenCommerce: ShoppingBag,
};

const BLURBS: Record<string, string> = {
  "Solaris ERP": "Run sales, stock, purchasing, CRM, HR and finance from one cloud platform, with live numbers for every team.",
};

function ProductCard({ product, featured = false }: { product: Product; featured?: boolean }) {
  const Icon = ICONS[product.name] ?? Store;
  return (
    <div
      className={`relative h-full overflow-hidden rounded-3xl border p-8 sm:p-10 flex flex-col ${
        featured
          ? "bg-gradient-to-br from-amber-50 via-white to-orange-50 border-orange-200/70 shadow-2xl shadow-orange-200/40"
          : "bg-gradient-to-br from-[#eef7f6] via-white to-white border-slate-200 shadow-2xl shadow-slate-300/40"
      }`}
    >
      <div
        aria-hidden
        className={`absolute -top-24 -right-24 w-80 h-80 rounded-full ${
          featured
            ? "bg-[radial-gradient(circle,rgba(255,170,60,0.35),transparent_70%)]"
            : "bg-[radial-gradient(circle,rgba(0,128,128,0.18),transparent_70%)]"
        }`}
      />
      <div aria-hidden className="absolute inset-0 grid-texture opacity-60" />

      <div className="relative flex-1">
        <div className="flex items-center gap-3 mb-6">
          <span
            className={`w-12 h-12 rounded-2xl flex items-center justify-center text-white shadow-lg ${
              featured
                ? "bg-gradient-to-br from-amber-400 to-[#FF6600] shadow-orange-500/30"
                : "bg-gradient-to-br from-[#008080] to-teal-600 shadow-teal-700/25"
            }`}
          >
            <Icon className="w-6 h-6" />
          </span>
          <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#FF6600]">{product.category}</span>
        </div>
        <h3 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 mb-3">{product.name}</h3>
        <p className="text-slate-600 text-lg max-w-md mb-8">{BLURBS[product.name] ?? product.description}</p>
        <ul className="grid grid-cols-2 sm:grid-cols-3 gap-x-4 gap-y-2.5 mb-10">
          {product.highlights.map((h) => (
            <li key={h} className="flex items-center gap-2 text-sm font-medium text-slate-700">
              <CheckCircle2 className="w-4 h-4 text-[#008080] shrink-0" />
              {h}
            </li>
          ))}
        </ul>
      </div>

      <Link
        href={product.href}
        className={`relative inline-flex items-center self-start px-6 py-3 rounded-full font-semibold transition-all hover:-translate-y-0.5 group ${
          featured
            ? "bg-gradient-to-r from-[#FF6600] to-[#e65c00] text-white shadow-lg shadow-orange-500/30"
            : "bg-slate-900 text-white hover:bg-[#008080]"
        }`}
      >
        Explore {product.name}
        <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
      </Link>
    </div>
  );
}

/** Desktop: section pins while scrolling and the product deck advances card by card. */
function PinnedDeck() {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const count = PRODUCTS.length;
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const railFill = useTransform(scrollYProgress, [0, 1], [0, 1]);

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
    <div ref={ref} className="relative hidden lg:block" style={{ height: `${count * 70 + 30}vh` }}>
      <div className="sticky top-0 h-screen flex items-center pt-16">
        <div className="container mx-auto px-8 grid grid-cols-12 gap-10 items-center">
          {/* Left: heading + progress rail */}
          <div className="col-span-5">
            <SectionHeading
              align="left"
              eyebrow="Our products"
              title={<>Ready-made software, <Highlight>ready to launch</Highlight></>}
              description="Proven products we build and support in-house. Go live in weeks, then customise as you grow."
              className="mb-10"
            />

            <div className="relative pl-8">
              <div className="absolute left-[7px] top-2 bottom-2 w-0.5 bg-slate-200 rounded-full" />
              <motion.div
                className="absolute left-[7px] top-2 bottom-2 w-0.5 origin-top rounded-full bg-gradient-to-b from-[#008080] to-[#FF6600]"
                style={{ scaleY: railFill }}
              />
              <ul className="space-y-1">
                {PRODUCTS.map((p, i) => (
                  <li key={p.name}>
                    <button
                      type="button"
                      onClick={() => scrollTo(i)}
                      className={`relative flex items-center gap-3 py-2 text-left transition-colors ${
                        i === active ? "text-slate-900" : "text-slate-400 hover:text-slate-600"
                      }`}
                    >
                      <span
                        className={`absolute -left-8 w-4 h-4 rounded-full border-2 transition-all ${
                          i <= active ? "bg-[#FF6600] border-[#FF6600] scale-100" : "bg-white border-slate-300 scale-75"
                        }`}
                      />
                      <span className={`font-bold transition-all ${i === active ? "text-lg" : "text-base"}`}>{p.name}</span>
                      <span className="text-xs font-medium text-slate-400">{p.category}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right: stacked deck */}
          <div className="col-span-7 relative h-[540px]">
            {PRODUCTS.map((p, i) => {
              const offset = i - active;
              return (
                <motion.div
                  key={p.name}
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
                  transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                  aria-hidden={offset !== 0}
                >
                  <ProductCard product={p} featured={i === 0} />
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
function StackedList() {
  return (
    <div className="lg:hidden container mx-auto px-4 md:px-8 py-24">
      <SectionHeading
        eyebrow="Our products"
        title={<>Ready-made software, <Highlight>ready to launch</Highlight></>}
        description="Proven products we build and support in-house. Go live in weeks, then customise as you grow."
      />
      <div className="space-y-5">
        {PRODUCTS.map((p, i) => (
          <BlurIn key={p.name} delay={i * 0.05}>
            <ProductCard product={p} featured={i === 0} />
          </BlurIn>
        ))}
      </div>
    </div>
  );
}

export function Products() {
  return (
    <section id="products" className="relative">
      <PinnedDeck />
      <StackedList />
    </section>
  );
}
