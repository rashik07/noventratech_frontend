import type { Metadata } from "next";
import { Sora, Manrope, JetBrains_Mono } from "next/font/google";
import { Navbar } from "@/components/sections/Navbar";
import { Footer } from "@/components/sections/Footer";
import { SolarisLanding } from "@/components/solaris/SolarisLanding";

// Solaris ERP brand type: Sora (display & wordmark), Manrope (body), JetBrains Mono (labels)
const sora = Sora({ variable: "--font-sora", subsets: ["latin"], display: "swap" });
const manrope = Manrope({ variable: "--font-manrope", subsets: ["latin"], display: "swap" });
const jetbrainsMono = JetBrains_Mono({ variable: "--font-jbmono", subsets: ["latin"], display: "swap" });

export const metadata: Metadata = {
  title: "Solaris ERP | All-in-One Cloud ERP by NoventraTech",
  description:
    "Solaris ERP connects sales & POS, inventory, purchasing, CRM, HR & payroll, finance and reporting in one cloud platform. Book a free demo.",
};

export default function SolarisERPPage() {
  return (
    <main className="min-h-screen flex flex-col bg-white">
      <Navbar />
      <div className={`${sora.variable} ${manrope.variable} ${jetbrainsMono.variable} solaris-brand flex-1`}>
        <SolarisLanding />
      </div>
      <Footer />
    </main>
  );
}
