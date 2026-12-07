"use client";

import Link from "next/link";
import Image from "next/image";
import { PRODUCTS } from "@/lib/products";

const linkColumns = [
  {
    title: "Services",
    links: [
      { name: "Website Development", href: "/services/website-development" },
      { name: "Custom Software", href: "/services/custom-software-development" },
      { name: "Ecommerce", href: "/services/ecommerce-development" },
      { name: "AI Automation", href: "/services/ai-automation" },
      { name: "Cloud & DevOps", href: "/services/cloud-service" },
    ],
  },
  {
    title: "Products",
    links: PRODUCTS.map((p) => ({ name: p.name, href: p.href })),
  },
  {
    title: "Company",
    links: [
      { name: "Services", href: "/#services" },
      { name: "Case Studies", href: "/#case-study" },
      { name: "Our Process", href: "/#process" },
      { name: "FAQ", href: "/#faq" },
      { name: "Contact", href: "/#contact" },
    ],
  },
];

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-900 pt-20 pb-10 relative overflow-hidden">
      {/* Decorative Glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full h-[300px] bg-[#FF6600]/10 blur-[120px] rounded-full pointer-events-none"></div>

      <div className="container mx-auto px-4 md:px-8 relative z-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 mb-16">

          {/* Brand Col */}
          <div className="sm:col-span-2 lg:col-span-4">
            <Link href="/" className="flex items-center space-x-2">
              <div className="relative h-12 md:h-16 w-32">
                <Image src="/nlogo.png" alt="NoventraTech Logo" fill className="object-contain" sizes="(max-width: 768px) 128px, 160px" />
              </div>
            </Link>
            <p className="text-slate-400 leading-relaxed max-w-sm mb-6">
              A software development company building custom solutions, AI integrations and ready-made business products like Solaris ERP.
            </p>
            <div className="flex space-x-4">
              {[
                {
                  name: "Facebook",
                  href: "https://www.facebook.com/profile.php?id=61588787775268",
                  icon: (
                    <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                      <path fillRule="evenodd" d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" clipRule="evenodd" />
                    </svg>
                  ),
                },
                
              ].map((social) => (
                <Link
                  key={social.name}
                  href={social.href}
                  target={social.href.startsWith("http") ? "_blank" : undefined}
                  rel={social.href.startsWith("http") ? "noopener noreferrer" : undefined}
                  className="w-10 h-10 rounded-full bg-slate-800 hover:bg-[#FF6600]/20 hover:border-[#FF6600]/50 flex items-center justify-center text-slate-400 hover:text-white transition-all border border-slate-700"
                >
                  <span className="sr-only">{social.name}</span>
                  {social.icon}
                </Link>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {linkColumns.map((col) => (
            <div key={col.title} className="lg:col-span-2">
              <h4 className="text-white font-bold mb-5">{col.title}</h4>
              <ul className="space-y-3">
                {col.links.map((link) => (
                  <li key={link.name}>
                    <Link href={link.href} className="text-sm text-slate-400 hover:text-[#FF8533] transition-colors">
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Contact Col */}
          <div className="lg:col-span-2">
            <h4 className="text-white font-bold mb-5">Get in touch</h4>
            <ul className="space-y-3 text-sm">
              <li>
                <a href="mailto:info@noventratech.net" className="text-slate-400 hover:text-[#FF8533] transition-colors break-all">
                  info@noventratech.net
                </a>
              </li>
              <li className="text-slate-400">
                <span className="block text-slate-500 text-xs">Bangladesh</span>
                <a href="tel:+8801724618480" className="hover:text-[#FF8533] transition-colors">+88017-24618480</a>
              </li>
              <li className="text-slate-400">
                <span className="block text-slate-500 text-xs">Australia</span>
                <a href="tel:+61410028061" className="hover:text-[#FF8533] transition-colors">+61410028061</a>
              </li>
            </ul>
            <Link
              href="/#contact"
              className="mt-5 inline-flex items-center justify-center bg-[#FF6600] hover:bg-[#e65c00] text-white rounded-lg px-5 py-2.5 text-sm font-bold transition-colors shadow-md"
            >
              Start a project
            </Link>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-slate-500 text-sm">
            &copy; {currentYear} NoventraTech. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
