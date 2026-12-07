import type { Metadata } from "next";
import { Navbar } from "@/components/sections/Navbar";
import { Footer } from "@/components/sections/Footer";
import { SolarisLanding } from "@/components/solaris/SolarisLanding";

export const metadata: Metadata = {
  title: "Solaris ERP | All-in-One Cloud ERP by NoventraTech",
  description:
    "Solaris ERP connects sales & POS, inventory, purchasing, CRM, HR & payroll, finance and reporting in one cloud platform. Book a free demo.",
};

export default function SolarisERPPage() {
  return (
    <main className="min-h-screen flex flex-col bg-white">
      <Navbar />
      <SolarisLanding />
      <Footer />
    </main>
  );
}
