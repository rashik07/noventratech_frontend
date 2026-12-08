"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Globe,
  ShoppingBag,
  Bot,
  Code,
  Cloud,
  ShieldCheck,
  Megaphone,
  PenTool,
  type LucideIcon,
} from "lucide-react";
import { SectionHeading, Highlight } from "@/components/ui/SectionHeading";

type Service = { title: string; description: string; icon: LucideIcon; href: string };

const services: Service[] = [
  {
    title: "Website Development",
    description: "High-performance, responsive websites and web apps built with modern frameworks like React and Next.js.",
    icon: Globe,
    href: "/services/website-development",
  },
  {
    title: "Custom Software",
    description: "Tailor-made software, SaaS platforms and mobile apps designed around your unique business needs.",
    icon: Code,
    href: "/services/custom-software-development",
  },
  {
    title: "Ecommerce Development",
    description: "Robust online stores with payments, inventory and POS integration that convert visitors into buyers.",
    icon: ShoppingBag,
    href: "/services/ecommerce-development",
  },
  {
    title: "AI Automation",
    description: "Intelligent AI agents and workflow automation to scale your operations efficiently.",
    icon: Bot,
    href: "/services/ai-automation",
  },
  {
    title: "Cloud & DevOps",
    description: "Scalable cloud infrastructure and automated CI/CD pipelines on AWS, Azure and GCP.",
    icon: Cloud,
    href: "/services/cloud-service",
  },
  {
    title: "Cyber Security",
    description: "Security audits, penetration testing and a secure development lifecycle for every release.",
    icon: ShieldCheck,
    href: "/services/cyber-security",
  },
  {
    title: "UI/UX Design",
    description: "User-centric design systems, wireframes and high-fidelity prototypes your users will love.",
    icon: PenTool,
    href: "/services/ui-ux-design",
  },
  {
    title: "Digital Marketing",
    description: "Data-driven marketing strategies to accelerate growth and maximise ROI.",
    icon: Megaphone,
    href: "/services/digital-marketing",
  },
];

export function Services() {
  return (
    <section id="services" className="pt-28 pb-24 relative">
      <div className="container mx-auto px-4 md:px-8 relative z-10">
        <SectionHeading
          eyebrow="Our services"
          title={<>End-to-end software, <Highlight>built to grow your business</Highlight></>}
          description="From the first wireframe to cloud deployment and marketing, one team handles your whole digital product."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 28, filter: "blur(8px)" }}
              whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.7, delay: (index % 4) * 0.09, ease: [0.22, 1, 0.36, 1] }}
            >
              <Link
                href={service.href}
                className="group relative flex flex-col h-full p-7 bg-white rounded-2xl border border-slate-200 hover:border-[#008080]/40 shadow-sm hover:shadow-xl hover:shadow-slate-200/70 hover:-translate-y-1 transition-all duration-300"
              >
                <div className="flex items-start justify-between mb-6">
                  <div className="w-12 h-12 rounded-xl bg-[#008080]/10 text-[#008080] flex items-center justify-center group-hover:bg-[#008080] group-hover:text-white transition-colors">
                    <service.icon className="w-6 h-6" />
                  </div>
                  <ArrowUpRight className="w-5 h-5 text-slate-300 group-hover:text-[#FF6600] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-2 group-hover:text-[#008080] transition-colors">
                  {service.title}
                </h3>
                <p className="text-slate-600 leading-relaxed text-sm">{service.description}</p>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
