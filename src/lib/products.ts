/** Single source of truth for NoventraTech products (navbar, footer, home page). */
export type Product = {
  name: string;
  href: string;
  /** Short line used in menus. */
  description: string;
  category: string;
  highlights: string[];
};

export const PRODUCTS: Product[] = [
  {
    name: "Solaris ERP",
    href: "/products/solaris-erp",
    description: "All-in-One Cloud ERP for Growing Businesses",
    category: "Flagship ERP",
    highlights: ["Sales & POS", "Inventory & Warehouse", "CRM", "HRM & Payroll", "Finance", "Reports"],
  },
  {
    name: "NovenPOS",
    href: "/products/novenpos",
    description: "Advanced Point of Sale System",
    category: "Retail",
    highlights: ["Real-time inventory", "Multi-store", "Sales analytics"],
  },
  {
    name: "EIMS",
    href: "/products/eims",
    description: "Education Institute Management System",
    category: "Education",
    highlights: ["Central data", "Workflow engine", "Custom reports"],
  },
  {
    name: "NovenHRM",
    href: "/products/novenhrm",
    description: "Comprehensive HR Management",
    category: "Human Resources",
    highlights: ["Attendance", "Payroll", "Leave management"],
  },
  {
    name: "NovenCommerce",
    href: "/products/novencommerce",
    description: "E-Commerce Solution With POS Integration",
    category: "E-Commerce",
    highlights: ["B2B & B2C stores", "Secure payments", "POS sync"],
  },
];
