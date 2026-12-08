"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, MapPin, Send, CheckCircle2 } from "lucide-react";
import { sendContactEmail } from "@/app/actions/contact";
import { SectionHeading, Highlight } from "@/components/ui/SectionHeading";

export function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setIsSubmitting(true);
    const formData = new FormData(e.currentTarget);
    const result = await sendContactEmail(formData);
    
    setIsSubmitting(false);
    if (result?.success) {
      setIsSuccess(true);
      (e.target as HTMLFormElement).reset();
      setTimeout(() => setIsSuccess(false), 5000);
    } else {
      alert(result?.error || "Failed to send message.");
    }
  }
  return (
    <section id="contact" className="pt-28 pb-32 relative overflow-hidden">
      {/* Soft glows + orbiting rings (light) */}
      <div aria-hidden className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_50%_60%_at_80%_70%,rgba(255,102,0,0.10),transparent_70%),radial-gradient(ellipse_45%_50%_at_10%_20%,rgba(0,128,128,0.10),transparent_70%)]" />
      <div aria-hidden className="absolute right-[-10%] top-1/2 w-0 h-0 pointer-events-none hidden md:block">
        {[
          { size: 520, duration: "40s", dot: "#008080" },
          { size: 760, duration: "60s", dot: "#FF6600" },
          { size: 1000, duration: "85s", dot: "#008080" },
        ].map((r) => (
          <div
            key={r.size}
            className="orbit-ring border border-dashed border-slate-300/70"
            style={{ width: r.size, height: r.size, ["--orbit-duration" as string]: r.duration }}
          >
            <span className="absolute left-1/2 -top-1.5 w-3 h-3 -translate-x-1/2 rounded-full" style={{ background: r.dot, boxShadow: `0 0 14px 4px ${r.dot}55` }} />
          </div>
        ))}
      </div>
      
      <div className="container mx-auto px-4 md:px-8 relative z-10">
        <div className="flex flex-col lg:flex-row gap-16">
          
          {/* Contact Info */}
          <div className="w-full lg:w-1/2">
            <SectionHeading
              align="left"
              eyebrow="Contact us"
              title={<>Let&apos;s build something <Highlight>amazing together</Highlight></>}
              description="Ready to start your next project, or want a demo of one of our products? Talk to our team about your ideas and requirements."
              className="mb-12"
            />

            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 rounded-xl bg-[#008080]/10 flex items-center justify-center text-[#008080] shrink-0 border border-[#008080]/20">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-slate-900 font-bold text-lg mb-1">Email Us</h4>
                  <a href="mailto:info@noventratech.net" className="text-slate-600 hover:text-[#008080] transition-colors">
                    info@noventratech.net
                  </a>
                </div>
              </div>
              
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 rounded-xl bg-[#FF6600]/10 flex items-center justify-center text-[#FF6600] shrink-0 border border-[#FF6600]/20">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-slate-900 font-bold text-lg mb-1">Bangladesh Office</h4>
                  <p className="text-slate-600">Road:2, Kallyanpur, Dhaka-1207, Bangladesh</p>
                  <p className="text-slate-600 text-sm mt-1">
                    Phone: <a href="tel:+8801724618480" className="hover:text-[#008080] transition-colors">+88017-24618480</a>
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 rounded-xl bg-[#FF6600]/10 flex items-center justify-center text-[#FF6600] shrink-0 border border-[#FF6600]/20">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-slate-900 font-bold text-lg mb-1">Australia Office</h4>
                  <p className="text-slate-600">Fred Pham Crescent, Doolandella, Queensland 4077, Australia</p>
                  <p className="text-slate-600 text-sm mt-1">
                    Phone: <a href="tel:+61410028061" className="hover:text-[#008080] transition-colors">+61410028061</a>
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="w-full lg:w-1/2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="bg-white border border-slate-200 p-8 rounded-3xl shadow-lg shadow-slate-200/50"
            >
              <h3 className="text-2xl font-bold text-slate-900 mb-6">Send us a message</h3>
              
              <form className="space-y-6" onSubmit={handleSubmit}>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-700">First Name</label>
                    <input 
                      type="text" 
                      name="firstName"
                      required
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-slate-900 focus:outline-none focus:border-[#008080] focus:ring-2 focus:ring-[#008080]/20 transition-all placeholder-slate-400"
                      placeholder="John"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-700">Last Name</label>
                    <input 
                      type="text" 
                      name="lastName"
                      required
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-slate-900 focus:outline-none focus:border-[#008080] focus:ring-2 focus:ring-[#008080]/20 transition-all placeholder-slate-400"
                      placeholder="Doe"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-700">Email Address</label>
                  <input 
                    type="email" 
                    name="email"
                    required
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-slate-900 focus:outline-none focus:border-[#008080] focus:ring-2 focus:ring-[#008080]/20 transition-all placeholder-slate-400"
                    placeholder="john@company.com"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-700">Project Details</label>
                  <textarea 
                    rows={4}
                    name="projectDetails"
                    required
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-slate-900 focus:outline-none focus:border-[#008080] focus:ring-2 focus:ring-[#008080]/20 transition-all resize-none placeholder-slate-400"
                    placeholder="Tell us about your project..."
                  ></textarea>
                </div>

                <button 
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full flex items-center justify-center space-x-2 bg-[#FF6600] hover:bg-[#e65c00] disabled:bg-[#FF6600]/50 disabled:cursor-not-allowed text-white py-4 rounded-xl font-bold transition-colors shadow-md shadow-[#FF6600]/20"
                >
                  <span>{isSubmitting ? "Sending..." : "Send Message"}</span>
                  {!isSubmitting && <Send className="w-5 h-5" />}
                </button>

                {isSuccess && (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="p-4 bg-green-50 text-green-700 rounded-xl flex items-start space-x-3 border border-green-200"
                  >
                    <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" />
                    <div>
                      <p className="font-bold">Message sent successfully!</p>
                      <p className="text-sm opacity-90">We'll get back to you as soon as possible.</p>
                    </div>
                  </motion.div>
                )}
              </form>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
