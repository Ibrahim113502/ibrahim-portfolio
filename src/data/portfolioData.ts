import type { PortfolioData } from "../types";

// ─────────────────────────────────────────────────────────────────────────────
// ✏️  REPLACE every value below with your real information.
//     Fields marked [OPTIONAL] can be left as empty strings or removed.
// ─────────────────────────────────────────────────────────────────────────────

export const portfolioData: PortfolioData = {
  // ── Identity ───────────────────────────────────────────────────────────────
  name: "Mohamed Ibrahim",
  tagline: "Full-Stack Developer & Mobile Engineer · South Tamil Nadu",
  about: `I'm a developer based in Nagercoil who builds products end-to-end — from React and React Native apps to IoT monitoring systems. At Creative Hub Technologies I've shipped business management software, invoice tools, and mobile solutions for 10+ clients across South Tamil Nadu. I care about clean architecture, high visual fidelity, and making technology feel effortless for the people who use it.`,
  email: "ibrahim74485529@gmail.com",          // ✏️ replace
  location: "Nagercoil, Tamil Nadu, India",

  socials: [
    { platform: "GitHub",   url: "https://github.com/Ibrahim113502",       icon: "github" },  // ✏️ replace
    { platform: "LinkedIn", url: "https://linkedin.com/in/mohamed-ibrahim-h-5aa305291/",   icon: "linkedin" }, // ✏️ replace
  ],

  // ── Projects ───────────────────────────────────────────────────────────────
 projects: [
  {
    id: "poultry-management",
    title: "Poultry Management System",
    description:
      "Business management system for poultry farms across South Tamil Nadu. Handles invoicing, order tracking, and multi-payment billing.",
    longDescription: `A dedicated management platform built for poultry businesses. I designed the full-stack architecture from Supabase RLS policies and session management to a polished React UI with TanStack Query and React Hook Form. Key challenges included debugging row-level security policies, building a reliable ensureSession() helper, and shipping an Instagram carousel marketing campaign for the product launch.`,
    techStack: ["React 18", "TypeScript", "Supabase", "TanStack Query", "React Hook Form", "Tailwind CSS"],
    demoUrl: "", // ✏️ add correct URL
    repoUrl: "", // ✏️ add correct URL
    imageUrl: "",
    featured: true,
    category: "web",
  },
  {
    id: "collection-system",
    title: "Collection System",
    description:
      "Multi-tenant collection and payment tracking system for SMEs across South Tamil Nadu. Handles invoicing, order tracking, and multi-payment billing.",
    longDescription: `A multi-tenant SaaS collection platform built for small and medium businesses. I designed the full-stack architecture from Supabase RLS policies and session management to a polished React UI with TanStack Query and React Hook Form. Key challenges included debugging row-level security policies, building a reliable ensureSession() helper, and shipping an Instagram carousel marketing campaign for the product launch.`,
    techStack: ["React 18", "TypeScript", "Supabase", "TanStack Query", "React Hook Form", "Tailwind CSS"],
    demoUrl: "https://payment-manager-rho.vercel.app/",
    repoUrl: "https://github.com/Ibrahim113502/payment-manager",
    imageUrl: "",
    featured: true,
    category: "web",
  },
  {
    id: "bell-app",
    title: "Bell Management App",
    description:
      "Cross-platform field-service app built with React Native and Expo SDK 54. Features signature capture, push notifications, and Excel report sharing.",
    longDescription: `A freelance project built for a field-service client. The app handles on-site job management with signature capture and push notifications. Built on Expo SDK 54 with full TypeScript support. Source code and project details available upon request.`,
    techStack: ["React Native", "Expo SDK 54", "TypeScript", "expo-notifications", "SheetJS"],
    demoUrl: "",
    repoUrl: "",
    imageUrl: "",
    featured: false,
    category: "mobile",
    // visibility: "on-request", // 🔒 Freelance project — source & demo available on request
  },
  {
    id: "billing-system",
    title: "Billing Software",
    description:
      "Freelance billing and invoice management system with PDF generation, multi-payment tracking, and printable bill formats.",
    longDescription: `A freelance billing solution designed for local businesses. Handles invoice creation, multi-payment tracking, and high-fidelity PDF bill generation using jsPDF and jspdf-autotable — closely matching printed bill book layouts. Built with React, TypeScript, and Electron for desktop use. Source code and project details available upon request.`,
    techStack: ["React", "TypeScript", "jsPDF", "jspdf-autotable", "Tailwind CSS", "Electron"],
    demoUrl: "",
    repoUrl: "",
    imageUrl: "",
    featured: false,
    category: "web",
    // visibility: "on-request", // 🔒 Freelance project — source & demo available on request
  },
  {
    id: "invoice-generator",
    title: "PDF Invoice Generator",
    description:
      "Pixel-perfect invoice generator for shops that matches printed bill-book layouts. Scan a QR code to instantly download and share bills via WhatsApp or any platform.",
    longDescription: `A client-facing billing tool built for local shops across South Tamil Nadu. Generates pixel-perfect PDF invoices that mirror traditional printed bill-book layouts using jsPDF and jspdf-autotable. Customers can scan a QR code to instantly download their bill and share it via WhatsApp, email, or any platform — no app install required. Built with React and TypeScript.`,
    techStack: ["TypeScript", "jsPDF", "jspdf-autotable", "React", "QR Code", "WhatsApp Share"],
    demoUrl: "",
    repoUrl: "",
    imageUrl: "",
    featured: false,
    category: "web",
    // visibility: "on-request", // 🔒 Freelance project — source & demo available on request
  },
  {
    id: "fb-education",
    title: "FB Education Student AI",
    description:
      "AI-powered student companion app for abroad education — analyzes academic profiles, suggests matching colleges, and calculates eligibility scores.",
    longDescription: `A mobile app built for FB Education Services to streamline the abroad study journey for students. The AI engine analyzes a student's academic profile, suggests best-fit colleges, and calculates eligibility scores — making consultancy faster and smarter. Paired with a SEO-optimized website and mobile web platform that showcases programs and university details. The app is currently in active development.`,
    techStack: ["React Native", "Expo", "TypeScript", "AI Analysis", "Tailwind CSS"],
    demoUrl: "",
    repoUrl: "",
    imageUrl: "",
    featured: false,
    category: "mobile",
    // status: "in-progress", // 🚧 App in active development
  },
  {
    id: "fb-education-web",
    title: "FB Education Services",
    description:
      "SEO-optimized abroad education consultancy website with a responsive mobile web experience for students exploring overseas universities.",
    longDescription: `An SEO-optimized, fully responsive abroad education consultancy website built for FB Education Services. Students can explore overseas universities, browse programs, and get in touch with consultants — all from desktop or mobile web. A companion mobile app with AI-powered college suggestions and eligibility score calculation is currently in active development.`,
    techStack: ["React", "TypeScript", "Tailwind CSS", "SEO", "Vercel"],
    demoUrl: "https://fbeducationservices.vercel.app/",
    repoUrl: "",
    imageUrl: "",
    featured: false,
    category: "web",
    // status: "active", // 🚧 Companion mobile app in development
  },
  {
    id: "aafi-moto-garage",
    title: "Aafi Moto Garage",
    description:
      "Buy and sell motors marketplace platform. Currently in active development with listings, inquiries, and vehicle detail pages.",
    longDescription: `An online motors marketplace built for Aafi Moto Garage — a platform where users can browse, buy, and sell motorcycles and vehicles. Features vehicle listings with detailed specs, inquiry flows, and a clean dealer-facing UI. Currently in active development with more features on the way. Built with React and deployed on Vercel.`,
    techStack: ["React", "TypeScript", "Tailwind CSS", "Vercel"],
    demoUrl: "https://aafi-moto-garage.vercel.app/",
    repoUrl: "",
    imageUrl: "",
    featured: false,
    category: "web",
    // status: "in-progress", // 🚧 Actively being developed
  },
  {
    id: "annachi-tea-shop",
    title: "Annachi Tea Shop",
    description:
      "Cinematic animated landing page for a Tamil tea shop brand. Smooth entrance animations built with Framer Motion and GSAP.",
    longDescription: `A cinematic animated website built for Annachi Tea Shop, a local Tamil tea brand. Features smooth entrance animations, scroll-triggered effects, and a warm brand aesthetic — all crafted with Framer Motion and GSAP on a Next.js and Tailwind CSS stack.`,
    techStack: ["React", "Next.js", "Tailwind CSS", "Framer Motion", "GSAP"],
    demoUrl: "",
    repoUrl: "",
    imageUrl: "",
    featured: false,
    category: "design",
  },
  {
    id: "iot-monitoring",
    title: "IoT Monitoring System",
    description:
      "Real-time device monitoring dashboard for industrial clients. Live sensor readings, alert thresholds, and historical charting.",
    longDescription: `A real-time IoT monitoring dashboard built for industrial clients under Creative Hub Technologies. Displays live sensor readings, configurable alert thresholds, and historical data charts — giving operators full visibility into their devices at a glance. Built with React, Node.js, MQTT, and Chart.js.`,
    techStack: ["React", "Node.js", "MQTT", "Chart.js", "TypeScript"],
    demoUrl: "",
    repoUrl: "",
    imageUrl: "",
    featured: false,
    category: "iot",
  },
  // {
  //   id: "manikandan-portfolio",
  //   title: "Manikandan G – Portfolio",
  //   description:
  //     "Professional portfolio site for a QA/Test Engineer at SODISYS. Clean layout, responsive design, and accessible markup.",
  //   longDescription: `A professional portfolio website built for Manikandan G, a QA/Test Engineer at SODISYS. Features a clean, responsive layout with accessible markup — showcasing his skills, experience, and projects in a polished and recruiter-friendly format.`,
  //   techStack: ["React", "CSS Modules", "TypeScript"],
  //   demoUrl: "",
  //   repoUrl: "",
  //   imageUrl: "",
  //   featured: false,
  //   category: "web",
  // },
],

  // ── Skills ─────────────────────────────────────────────────────────────────
  skills: [
    // Frontend
    { name: "React / React Native", level: 5, category: "frontend" },
    { name: "TypeScript",           level: 5, category: "frontend" },
    { name: "Tailwind CSS",         level: 4, category: "frontend" },
    { name: "Framer Motion / GSAP", level: 4, category: "frontend" },
    // Backend
    { name: "Supabase / PostgreSQL",level: 4, category: "backend" },
    { name: "Node.js",              level: 3, category: "backend" },
    { name: "REST APIs",            level: 4, category: "backend" },
    // Mobile
    { name: "Expo SDK",             level: 5, category: "mobile" },
    { name: "React Navigation",     level: 4, category: "mobile" },
    // Tools
    { name: "Git & GitHub",         level: 4, category: "tools" },
    { name: "EAS Build",            level: 4, category: "tools" },
    { name: "Figma",                level: 3, category: "tools" },
    // Design
    { name: "UI/UX Design",         level: 4, category: "design" },
    { name: "Digital Marketing",    level: 3, category: "design" },
  ],

  // ── Experience ─────────────────────────────────────────────────────────────
  experience: [
    {
      company: "Creative Hub Technologies (CHT)",
      role: "Full-Stack Developer",
      duration: "2023 – Present",
      description: [
        "Architected and shipped BM Software, a multi-tenant SaaS platform for SME business management.",
        "Built and maintained SodiSys Mobile App (React Native / Expo SDK 54) for field-service operations.",
        "Developed pixel-perfect PDF invoice generators for multiple clients using jsPDF & TypeScript.",
        // "Led Tamil-language digital marketing strategy and 10-day video script series for South Tamil Nadu audiences.",
        // "Managed domain activation and brand development for CHT's own products (bussi-nest.com, creativehubtech.net).",
      ],
    },
    {
      company: "Udaya School of Engineering (Anna University)",
      role: "MCA Student",
      duration: "2022 – Present",
      description: [
        "Master of Computer Applications — specialising in software engineering and mobile computing.",
        "Industrial training project: Inventory Management Application using React Native, TypeScript, SQLite & Drizzle ORM.",
      ],
    },
  ],

  // ── Testimonials [OPTIONAL] ────────────────────────────────────────────────
  // ── Testimonials [OPTIONAL] ────────────────────────────────────────────────
testimonials: [
  {
    name: "Hafees",
    role: "Owner, MRS Traders",
    quote:
      "Ibrahim delivered exactly what we needed — the invoice tool looks just like our printed bill book and saves us hours every week.",
    avatar: "",
  },
  // {
  //   name: "Manikandan G",
  //   role: "QA Engineer, SODISYS",
  //   quote:
  //     "He built my portfolio quickly and it looked better than anything I could have imagined. Very detail-oriented.",
  //   avatar: "",
  // },
  {
    name: "Adv Ashif Muhammed",
    role: "Director, FB Education Services",
    quote:
      "The website looks professional and ranks well on Google. Students find it easy to explore universities and reach out to us directly.",
    avatar: "",
  },
  {
    name: "Aafith",
    role: "Owner, Aafi Moto Garage",
    quote:
      "Our vehicle listings are now online and easy to manage. Ibrahim understood exactly what we needed for a buy-and-sell platform.",
    avatar: "",
  },
  {
    name: "Bell Service Client",
    role: "Field Service Manager",
    quote:
      "The app made our on-site operations much smoother — signature capture, notifications, and Excel reports all in one place.",
    avatar: "",
  },
  {
    name: "Ijaz Ahamed",
    role: "Owner, Bike Parts Wholesale Shop, Nagercoil",
    quote:
      "Billing used to take so much time. Now I just generate the PDF and my customers get it on WhatsApp in seconds — very convenient.",
    avatar: "",
  },
  {
    name: "Manikandan",
    role: "Owner, Johnson Wholesale Shop, Nagercoil",
    quote:
      "The bill format looks exactly like our old printed books. My staff picked it up immediately with no training needed.",
    avatar: "",
  },
  {
    name: "Thameem Ansari",
    role: "Owner, New Sticker, Chunkankadai, Nagercoil",
    quote:
      "Simple and fast — I can generate a bill and share it on WhatsApp before the customer even walks out the door.",
    avatar: "",
  },
  {
    name: "Anbil Ansar",
    role: "Owner, Sticker Shoppe, Chettikulam, Nagercoil",
    quote:
      "Ibrahim built exactly what our shop needed. The QR bill sharing is a feature our customers always appreciate.",
    avatar: "",
  },
],
};
