"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { SectionHeading, Highlight } from "@/components/ui/SectionHeading";
import { BlurIn } from "@/components/motion";

export function FAQ() {
  const faqs = [
    {
      question: "What is your typical software development process?",
      answer: "We follow an Agile methodology. Our process starts with a Discovery phase to understand your requirements, followed by Planning, Design, Development, Testing, and Deployment. We ensure continuous communication with weekly sprint reviews.",
    },
    {
      question: "How long does it take to build a custom application?",
      answer: "The timeline varies greatly depending on the complexity of the project. A simple MVP might take 4-8 weeks, while an enterprise-level platform could take 3-6 months. We provide a detailed timeline during the planning phase.",
    },
    {
      question: "Do you provide support after the project is launched?",
      answer: "Absolutely. We offer various maintenance and support packages, including 24/7 SLA-backed support, bug fixes, performance monitoring, and feature enhancements to ensure your application runs smoothly.",
    },
    {
      question: "Will I own the source code?",
      answer: "Yes, once the project is completed and all invoices are settled, the intellectual property and full source code are transferred to you.",
    },
    {
      question: "Can I buy one of your products without custom development?",
      answer: "Yes. Solaris ERP, NovenPOS, EIMS, NovenHRM and NovenCommerce are ready-made products. We set them up, migrate your data and train your team, so you can go live without a custom build. If you need extra features later, we can add them.",
    },
    {
      question: "Which product is right for my business?",
      answer: "If you need sales, inventory, purchasing, HR and finance in one place, Solaris ERP is the best fit. If you only need a single area such as a POS, an online store or HR, our focused products may suit you better. Book a free consultation and we'll recommend the right option.",
    },
    {
      question: "What technologies do you specialize in?",
      answer: "We specialize in modern web and mobile stacks, including React, Next.js, Node.js, Python, AWS, and React Native. However, we are technology agnostic and always choose the best tool for your specific requirements.",
    },
  ];

  return (
    <section id="faq" className="pt-28 pb-24 relative">
      <div className="container mx-auto px-4 md:px-8 max-w-4xl">
        <SectionHeading
          eyebrow="FAQ"
          title={<>Frequently asked <Highlight>questions</Highlight></>}
          description="Got questions? We've got answers. If you don't see yours here, just reach out."
        />

        <BlurIn className="bg-white border border-slate-200 rounded-3xl p-6 md:p-10 shadow-xl shadow-slate-200/50">
          <Accordion className="w-full">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`} className="border-b border-slate-100 last:border-0">
                <AccordionTrigger className="items-center gap-4 text-left text-lg font-bold text-slate-900 hover:text-[#008080] hover:no-underline py-6 transition-colors **:data-[slot=accordion-trigger-icon]:hidden">
                  {faq.question}
                  <span aria-hidden className="ml-auto shrink-0 w-9 h-9 rounded-full bg-slate-100 text-slate-500 flex items-center justify-center text-xl leading-none transition-all duration-300 group-aria-expanded/accordion-trigger:rotate-45 group-aria-expanded/accordion-trigger:bg-[#FF6600] group-aria-expanded/accordion-trigger:text-white">+</span>
                </AccordionTrigger>
                <AccordionContent className="text-slate-600 text-base leading-relaxed pb-6">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </BlurIn>
      </div>
    </section>
  );
}
