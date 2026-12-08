"use client";

import { Star, Quote } from "lucide-react";
import { SectionHeading, Highlight } from "@/components/ui/SectionHeading";
import { Marquee, StackSection } from "@/components/motion";

type Testimonial = {
  /** Client's name, or initials if they prefer to stay anonymous. */
  name: string;
  /** e.g. "CTO, Acme Ltd" */
  role: string;
  text: string;
};

/**
 * Add REAL client quotes here (with their permission).
 * The section stays hidden while this list is empty, so no placeholder copy ever ships.
 */
const testimonials: Testimonial[] = [];

function initials(name: string) {
  return name
    .split(/\s+/)
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

export function Testimonials() {
  if (testimonials.length === 0) return null;

  return (
    <StackSection className="bg-slate-50">
    <section id="testimonials" className="pt-28 pb-24">
      <div className="container mx-auto px-4 md:px-8">
        <SectionHeading
          eyebrow="Testimonials"
          title={<>Trusted by teams who <Highlight>ship with us</Highlight></>}
          description="Here's what our partners say about working with NoventraTech."
        />

        <Marquee duration={60}>
          {testimonials.map((t, index) => (
            <figure
              key={t.name + index}
              className="relative w-[360px] shrink-0 flex flex-col bg-white border border-slate-200 p-8 rounded-2xl shadow-sm hover:shadow-lg transition-shadow"
            >
              <Quote className="absolute top-6 right-6 w-10 h-10 text-[#008080]/10" />
              <div className="flex gap-1 mb-5" aria-label="5 out of 5 stars">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                ))}
              </div>
              <blockquote className="text-slate-700 leading-relaxed flex-1">&ldquo;{t.text}&rdquo;</blockquote>
              <figcaption className="flex items-center gap-3 mt-6 pt-5 border-t border-slate-100">
                <span className="w-11 h-11 rounded-full bg-gradient-to-br from-[#008080] to-[#FF6600] text-white text-sm font-bold flex items-center justify-center">
                  {initials(t.name)}
                </span>
                <div>
                  <div className="font-bold text-slate-900">{t.name}</div>
                  <div className="text-sm text-slate-500">{t.role}</div>
                </div>
              </figcaption>
            </figure>
          ))}
        </Marquee>
      </div>
    </section>
    </StackSection>
  );
}
