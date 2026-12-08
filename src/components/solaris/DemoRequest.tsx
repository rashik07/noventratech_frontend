"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState, useTransition, type ReactNode } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, CheckCircle2, Loader2, X } from "lucide-react";
import { sendDemoRequest } from "@/app/actions/demo";

const EASE = [0.22, 1, 0.36, 1] as const;

const BUSINESS_TYPES = ["Retail / Supershop", "Electronics & spare parts", "Wholesale & distribution", "Service / agency", "Manufacturing", "Other"];
const TEAM_SIZES = ["1–10", "11–50", "51–200", "200+"];
const MODULE_OPTIONS = ["Sales & POS", "Inventory", "Purchasing", "CRM", "HRM & Payroll", "Finance", "Projects", "Reports"];

/* -------------------------------------------------------------------------- */
/*  Context: any button on the page can open the demo form                     */
/* -------------------------------------------------------------------------- */

type OpenOptions = { module?: string };
const DemoContext = createContext<(opts?: OpenOptions) => void>(() => {});
export const useDemoRequest = () => useContext(DemoContext);

export function DemoRequestProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const [preset, setPreset] = useState<OpenOptions>({});

  const openDemo = useCallback((opts: OpenOptions = {}) => {
    setPreset(opts);
    setOpen(true);
  }, []);

  return (
    <DemoContext.Provider value={openDemo}>
      {children}
      <AnimatePresence>{open && <DemoModal preset={preset} onClose={() => setOpen(false)} />}</AnimatePresence>
    </DemoContext.Provider>
  );
}

/** Opens the demo form. Styled like the page's primary button. */
export function DemoButton({
  children,
  module,
  className = "",
  showArrow = true,
}: {
  children: ReactNode;
  module?: string;
  className?: string;
  showArrow?: boolean;
}) {
  const openDemo = useDemoRequest();
  return (
    <button type="button" onClick={() => openDemo({ module })} className={`group ${className}`}>
      {children}
      {showArrow && <ArrowRight className="ml-2 w-5 h-5 transition-transform group-hover:translate-x-1" />}
    </button>
  );
}

/* -------------------------------------------------------------------------- */
/*  Modal                                                                      */
/* -------------------------------------------------------------------------- */

const inputCls =
  "w-full px-4 py-3 rounded-xl bg-[#F4F6FA] border border-slate-200 text-sm text-[#0A0F1A] placeholder:text-[#8E99AA] focus:outline-none focus:bg-white focus:border-[#3D7BFF] focus:ring-4 focus:ring-[#3D7BFF]/15 transition";
const labelCls = "font-label block text-[11px] uppercase tracking-[0.16em] text-slate-500 mb-1.5";

function DemoModal({ preset, onClose }: { preset: OpenOptions; onClose: () => void }) {
  const [pending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState(false);
  const firstField = useRef<HTMLInputElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);

  // Lock page scroll, focus the first field, close on Escape, keep Tab inside the dialog
  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    const prevFocus = document.activeElement as HTMLElement | null;
    document.body.style.overflow = "hidden";
    const t = setTimeout(() => firstField.current?.focus(), 50);

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key !== "Tab" || !dialogRef.current) return;
      const els = dialogRef.current.querySelectorAll<HTMLElement>("button, input, select, textarea, a[href]");
      if (!els.length) return;
      const first = els[0];
      const last = els[els.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      clearTimeout(t);
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
      prevFocus?.focus?.();
    };
  }, [onClose]);

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);
    const data = new FormData(e.currentTarget);
    startTransition(async () => {
      const res = await sendDemoRequest(data);
      if (res.success) setDone(true);
      else setError(res.error ?? "Something went wrong. Please try again.");
    });
  };

  return (
    <motion.div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
    >
      <div className="absolute inset-0 bg-[#04060A]/60 backdrop-blur-sm" onClick={onClose} aria-hidden />

      <motion.div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="demo-title"
        initial={{ opacity: 0, y: 30, scale: 0.97, filter: "blur(8px)" }}
        animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
        exit={{ opacity: 0, y: 20, scale: 0.98, filter: "blur(6px)" }}
        transition={{ duration: 0.45, ease: EASE }}
        className="relative w-full max-w-2xl max-h-[calc(100dvh-2rem)] overflow-y-auto rounded-3xl bg-white shadow-[0_40px_100px_-30px_rgba(4,6,10,0.6)]"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute right-4 top-4 z-10 w-9 h-9 rounded-full bg-[#F4F6FA] hover:bg-slate-200 text-slate-500 flex items-center justify-center transition-colors"
        >
          <X className="w-4 h-4" />
        </button>

        {done ? (
          <div className="px-8 py-16 sm:px-12 text-center">
            <motion.div
              initial={{ scale: 0.6, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5, ease: EASE }}
              className="mx-auto mb-6 w-16 h-16 rounded-full bg-[#3D7BFF]/10 text-[#3D7BFF] flex items-center justify-center"
            >
              <CheckCircle2 className="w-8 h-8" />
            </motion.div>
            <h2 id="demo-title" className="text-2xl sm:text-3xl font-semibold text-[#0A0F1A] mb-3">
              Demo request received
            </h2>
            <p className="text-slate-600 max-w-md mx-auto mb-8">
              Thanks! Our Solaris team will contact you within one business day to schedule your demo.
            </p>
            <button
              type="button"
              onClick={onClose}
              className="inline-flex items-center justify-center px-6 py-3 rounded-xl bg-[#1F4FD8] hover:bg-[#3D7BFF] text-white font-semibold transition-colors"
            >
              Done
            </button>
          </div>
        ) : (
          <>
            <div className="px-6 pt-8 pb-6 sm:px-10 sm:pt-10 border-b border-slate-100">
              <Image src="/solaris/solaris-lockup.png" alt="Solaris ERP" width={Math.round(26 * (854 / 169))} height={26} className="mb-6" />
              <h2 id="demo-title" className="text-2xl sm:text-3xl font-semibold text-[#0A0F1A] mb-2">
                Book a free demo
              </h2>
              <p className="text-slate-600 text-sm sm:text-base">
                Tell us a little about your business and we&apos;ll show you Solaris running on your own workflows.
              </p>
            </div>

            <form onSubmit={onSubmit} className="px-6 py-6 sm:px-10 sm:py-8 space-y-5">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="demo-name" className={labelCls}>Full name *</label>
                  <input ref={firstField} id="demo-name" name="name" required autoComplete="name" placeholder="Your name" className={inputCls} />
                </div>
                <div>
                  <label htmlFor="demo-company" className={labelCls}>Company *</label>
                  <input id="demo-company" name="company" required autoComplete="organization" placeholder="Company name" className={inputCls} />
                </div>
                <div>
                  <label htmlFor="demo-email" className={labelCls}>Work email *</label>
                  <input id="demo-email" name="email" type="email" required autoComplete="email" placeholder="name@company.com" className={inputCls} />
                </div>
                <div>
                  <label htmlFor="demo-phone" className={labelCls}>Phone *</label>
                  <input id="demo-phone" name="phone" type="tel" required autoComplete="tel" placeholder="+880 1XXX-XXXXXX" className={inputCls} />
                </div>
                <div>
                  <label htmlFor="demo-type" className={labelCls}>Business type</label>
                  <select id="demo-type" name="businessType" defaultValue="" className={inputCls}>
                    <option value="" disabled>Select one</option>
                    {BUSINESS_TYPES.map((t) => (
                      <option key={t}>{t}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label htmlFor="demo-size" className={labelCls}>Team size</label>
                  <select id="demo-size" name="teamSize" defaultValue="" className={inputCls}>
                    <option value="" disabled>Select one</option>
                    {TEAM_SIZES.map((t) => (
                      <option key={t}>{t}</option>
                    ))}
                  </select>
                </div>
              </div>

              <fieldset>
                <legend className={labelCls}>Modules you&apos;re interested in</legend>
                <div className="flex flex-wrap gap-2">
                  {MODULE_OPTIONS.map((m) => (
                    <label key={m} className="cursor-pointer">
                      <input
                        type="checkbox"
                        name="modules"
                        value={m}
                        defaultChecked={preset.module ? preset.module.startsWith(m.split(" ")[0]) : false}
                        className="peer sr-only"
                      />
                      <span className="inline-block px-3.5 py-1.5 rounded-full border border-slate-200 bg-white text-xs font-semibold text-slate-600 transition-colors peer-checked:bg-[#3D7BFF] peer-checked:border-[#3D7BFF] peer-checked:text-white peer-focus-visible:ring-4 peer-focus-visible:ring-[#3D7BFF]/25 hover:border-[#3D7BFF]/50">
                        {m}
                      </span>
                    </label>
                  ))}
                </div>
              </fieldset>

              <div>
                <label htmlFor="demo-message" className={labelCls}>Anything we should know?</label>
                <textarea
                  id="demo-message"
                  name="message"
                  rows={3}
                  placeholder="Number of outlets, current software, preferred demo time…"
                  className={`${inputCls} resize-none`}
                />
              </div>

              {error && (
                <p role="alert" className="text-sm font-medium text-red-600">
                  {error}
                </p>
              )}

              <div className="flex flex-col-reverse sm:flex-row sm:items-center sm:justify-between gap-4 pt-1">
                <p className="text-xs text-[#8E99AA]">Free, no obligation. We&apos;ll reply within one business day.</p>
                <button
                  type="submit"
                  disabled={pending}
                  className="group inline-flex items-center justify-center px-7 py-3.5 rounded-xl bg-[#1F4FD8] hover:bg-[#3D7BFF] disabled:opacity-70 text-white font-semibold transition-all shadow-[0_10px_30px_-10px_rgba(31,79,216,0.6)]"
                >
                  {pending ? (
                    <>
                      <Loader2 className="mr-2 w-4 h-4 animate-spin" /> Sending…
                    </>
                  ) : (
                    <>
                      Request demo <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
                    </>
                  )}
                </button>
              </div>
            </form>
          </>
        )}
      </motion.div>
    </motion.div>
  );
}
