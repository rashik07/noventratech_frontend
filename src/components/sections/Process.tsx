"use client";

import { motion } from "framer-motion";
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

export function Process() {
  return (
    <section id="process" className="py-24 relative overflow-hidden bg-white">
      <div className="container mx-auto px-4 md:px-8">
        <SectionHeading
          eyebrow="Our process"
          title={<>A proven path from <Highlight>idea to launch</Highlight></>}
          description="An agile methodology that delivers high-quality software on time and within budget, with demos every sprint."
        />

        <div className="relative">
          {/* Connector line (desktop) */}
          <div
            aria-hidden
            className="hidden lg:block absolute top-7 left-[7%] right-[7%] h-0.5 bg-gradient-to-r from-[#008080] via-amber-400 to-[#FF6600] opacity-30"
          />

          <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-7 gap-5 lg:gap-4">
            {steps.map((step, index) => (
              <motion.li
                key={step.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.06 }}
                className="group relative flex lg:flex-col items-start lg:items-center gap-4 lg:gap-0 lg:text-center p-5 lg:p-0 rounded-2xl border border-slate-200 lg:border-0 bg-slate-50/60 lg:bg-transparent"
              >
                <div className="relative z-10 shrink-0 w-14 h-14 rounded-2xl bg-white border-2 border-slate-100 shadow-md shadow-slate-200/70 flex items-center justify-center text-[#008080] lg:mb-4 group-hover:border-[#008080]/40 group-hover:-translate-y-1 transition-all">
                  <step.icon className="w-6 h-6" />
                  <span className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-[#FF6600] text-white text-[11px] font-bold flex items-center justify-center">
                    {index + 1}
                  </span>
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 mb-1">{step.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{step.description}</p>
                </div>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
