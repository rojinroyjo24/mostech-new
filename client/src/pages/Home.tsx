import React, { useEffect, useState, useRef } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  ArrowUp,
  BarChart3,
  Bot,
  BrainCircuit,
  Building2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ClipboardList,
  CloudCog,
  Code2,
  Factory,
  FileCode2,
  Glasses,
  GraduationCap,
  HardHat,
  HeartPulse,
  Landmark,
  Lightbulb,
  MapPin,
  Menu,
  MessageCircle,
  Network,
  Phone,
  ShieldCheck,
  ShoppingBag,
  Truck,
  UserRoundCheck,
  Workflow,
  X,
  Check,
  CheckSquare,
  Sparkles,
  Globe,
  Gauge,
  Radio,
} from "lucide-react";
import { ContactModal } from "@/components/ContactModal";
import { WorldMapVisual } from "@/components/WorldMapVisual";

const ASSETS = {
  hero: "/images/hero.png",
  logo: "/images/logo.webp",
  platform: "/images/platform-isometric.jpg",
  erp: "/images/enterprice.png",
  workforce: "/images/workforec.png",
  manufacturing: "/images/project-manufacturing.jpg",
  ai: "/images/innovation-ai.jpg",
  robotics: "/images/innovation-robotics.jpg",
  vr: "/images/innovation-vr.jpg",
  automation: "/images/innovation-automation.jpg",
  cta: "/images/cta-dubai.jpg",
};

const productMenu = [
  { title: "Mostech NEXORA", sub: "ERP", icon: Building2, desc: "Intelligent Enterprise Management" },
  { title: "Mostech HUVIA", sub: "HRMS", icon: UserRoundCheck, desc: "Smart Workforce Platform" },
  { title: "Project Management", sub: "PM", icon: ClipboardList, desc: "Plan, track & deliver efficiently" },
  { title: "Task Management", sub: "FLOW", icon: CheckSquare, desc: "Boost team productivity" },
  { title: "WhatsApp Chatbot", sub: "AI", icon: MessageCircle, desc: "Automate customer support" },
  { title: "XML / eCTD Solution", sub: "REG", icon: FileCode2, desc: "Regulatory submissions compliance" },
];

const capabilities = [
  { title: "AI & Automation", icon: BrainCircuit },
  { title: "Software Engineering", icon: Code2, featured: true },
  { title: "VR & Immersive Technology", icon: Glasses },
  { title: "Robotics", icon: Bot },
  { title: "Cloud & Digital Platforms", icon: CloudCog },
  { title: "Enterprise Solutions", icon: Building2 },
  { title: "Data & Analytics", icon: BarChart3 },
  { title: "Digital Transformation", icon: Network },
];

const products = [
  {
    title: "MOSTECH NEXORA",
    tag: "ERP Ecosystem",
    category: "Enterprise Resource Planning",
    gradient: "from-blue-600 to-indigo-600",
    glowColor: "rgba(37, 99, 235, 0.25)",
    description: "Intelligent multi-entity financial ledger, automated supply-chain telemetry & predictive demand planning.",
    features: ["Multi-Entity Ledger", "Real-Time Supply Chain", "Automated Financials"],
    icon: Building2,
  },
  {
    title: "MOSTECH HUVIA",
    tag: "HRMS Enterprise",
    category: "Workforce & Talent Cloud",
    gradient: "from-emerald-600 to-teal-600",
    glowColor: "rgba(16, 185, 129, 0.25)",
    description: "AI-assisted clinical and enterprise shift scheduling, regional payroll compliance & performance telemetry.",
    features: ["AI Shift Scheduling", "GCC Payroll & Tax", "Talent Intelligence"],
    icon: UserRoundCheck,
  },
  {
    title: "PROJECT MANAGEMENT",
    tag: "Agile PMO",
    category: "Collaborative Workspace",
    gradient: "from-sky-600 to-blue-700",
    glowColor: "rgba(2, 132, 199, 0.25)",
    description: "High-velocity delivery engine with live Gantt mapping, cross-squad resource allocation & milestone tracking.",
    features: ["Interactive Gantt & Kanban", "Resource Heatmaps", "Milestone Automation"],
    icon: ClipboardList,
  },
  {
    title: "TASK MANAGEMENT",
    tag: "Flow Ops",
    category: "Execution & Productivity",
    gradient: "from-amber-500 to-orange-600",
    glowColor: "rgba(245, 158, 11, 0.25)",
    description: "Organize mission-critical priorities, track real-time team throughput, and accelerate sprint deliveries.",
    features: ["SLA & Priority Queues", "Cross-Team Handoffs", "Time & Cost Metrics"],
    icon: CheckSquare,
  },
  {
    title: "WHATSAPP CHATBOT",
    tag: "AI Conversational",
    category: "Autonomous Client Engagement",
    gradient: "from-green-600 to-emerald-600",
    glowColor: "rgba(34, 197, 94, 0.25)",
    description: "Enterprise WhatsApp bot with multilingual natural language understanding, CRM synchronization & 24/7 self-service.",
    features: ["Multilingual NLU", "Instant CRM Sync", "Human Escalation Routing"],
    icon: MessageCircle,
  },
  {
    title: "XML / eCTD SOLUTION",
    tag: "Regulatory Cloud",
    category: "Compliance & Submissions",
    gradient: "from-indigo-600 to-purple-600",
    glowColor: "rgba(99, 102, 241, 0.25)",
    description: "Automated electronic common technical document (eCTD) authoring, regulatory validation & lifecycle auditing.",
    features: ["FDA / EMA Standards", "Secure Dossier Vault", "Full Audit Trails"],
    icon: FileCode2,
  },
];

const industries = [
  { label: "Healthcare", sub: "Clinical & HRMS", icon: HeartPulse },
  { label: "Construction", sub: "BIM & Projects", icon: HardHat },
  { label: "Manufacturing", sub: "IIoT & ERP", icon: Factory },
  { label: "Education", sub: "EdTech & LMS", icon: GraduationCap },
  { label: "Retail", sub: "Omnichannel", icon: ShoppingBag },
  { label: "Logistics", sub: "Fleet & Supply", icon: Truck },
  { label: "Finance", sub: "Ledger & Compliance", icon: Landmark },
  { label: "Government", sub: "Civic Platforms", icon: Building2 },
];

const projects = [
  {
    title: "Enterprise Resource Planning System",
    tag: "ERP Ecosystem",
    tagColor: "from-blue-600 to-indigo-600",
    image: ASSETS.erp,
    client: "Global Logistics & Trade Corp",
    metrics: "42% Efficiency Gain",
    summary: "Integrated financial ledger, global supply-chain telemetry & predictive demand orchestration.",
  },
  {
    title: "Workforce Management Platform",
    tag: "HRMS Enterprise",
    tagColor: "from-emerald-600 to-teal-600",
    image: ASSETS.workforce,
    client: "Middle East Healthcare Network",
    metrics: "15,000+ Staff Coordinated",
    summary: "AI-assisted clinical shift scheduling, regional compliance & workforce performance insights.",
  },
  // {
  //   title: "Smart Manufacturing Solution",
  //   tag: "Digital Transformation",
  //   tagColor: "from-cyan-600 to-blue-600",
  //   image: ASSETS.manufacturing,
  //   client: "Industrial Automation Hub",
  //   metrics: "99.98% Factory Uptime",
  //   summary: "Real-time IIoT telemetry, edge machine vision & predictive zero-downtime assembly lines.",
  // },
];

const innovationCards = [
  {
    title: "Artificial Intelligence",
    label: "AI",
    image: ASSETS.ai,
    icon: BrainCircuit,
    desc: "Autonomous neural decision systems & predictive analytics",
  },
  {
    title: "Advanced Robotics",
    label: "Robotics",
    image: ASSETS.robotics,
    icon: Bot,
    desc: "Precision industrial robotics and intelligent automation",
  },
  {
    title: "Virtual Reality",
    label: "VR / Spatial",
    image: ASSETS.vr,
    icon: Glasses,
    desc: "Immersive digital twins, simulation & spatial computing",
  },
  {
    title: "Intelligent Automation",
    label: "Automation",
    image: ASSETS.automation,
    icon: Workflow,
    desc: "End-to-end algorithmic orchestration & workflows",
  },
];

const whyValues = [
  {
    title: "Innovation First",
    icon: Lightbulb,
    text: "We build future-ready solutions using emerging AI, robotics and cloud technologies.",
  },
  {
    title: "Quality & Security",
    icon: ShieldCheck,
    text: "We follow rigorous global standards and ISO certifications to deliver secure software.",
  },
  {
    title: "Customer Success",
    icon: UserRoundCheck,
    text: "We focus on measurable ROI, transparent delivery milestones and long-term partnerships.",
  },
  {
    title: "Agile & Scalable",
    icon: Network,
    text: "Our modular architectures grow effortlessly with your business as you expand globally.",
  },
];

function BrandLockup({ inverse = false }: { inverse?: boolean }) {
  return (
    <a
      href="#home"
      className={`brand-lockup ${inverse ? "brand-lockup-badge" : ""}`}
      aria-label="MOSTECH Business Solutions Homepage"
    >
      <img
        src={ASSETS.logo}
        alt="MOSTECH Business Solutions"
        className="brand-logo-img"
      />
    </a>
  );
}

function SectionHeading({
  eyebrow,
  title,
  className = "",
  light = false,
}: {
  eyebrow: string;
  title: React.ReactNode;
  className?: string;
  light?: boolean;
}) {
  return (
    <div className={`section-heading ${className}`}>
      <p className={`eyebrow ${light ? "eyebrow-light" : ""}`}>{eyebrow}</p>
      <h2 className={light ? "text-white" : "text-slate-900"}>{title}</h2>
    </div>
  );
}

function LinkedinIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

function FacebookIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}

function InstagramIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

function YoutubeIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
      <polygon points="10 15 15 12 10 9 10 15" />
    </svg>
  );
}

export default function Home() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileProductsOpen, setMobileProductsOpen] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState("General Enterprise Inquiry");
  const [activeProject, setActiveProject] = useState(0);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const dropdownTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  const reduceMotion = useReducedMotion();

  // Scroll listener for sticky header & back-to-top button
  useEffect(() => {
    const handleScroll = () => {
      const scrollPos = window.scrollY;
      setIsScrolled(scrollPos > 25);
      setShowBackToTop(scrollPos > 450);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (!target.closest(".nav-item-wrap")) {
        setActiveDropdown(null);
      }
    };
    document.addEventListener("click", handleClickOutside);
    return () => document.removeEventListener("click", handleClickOutside);
  }, []);

  const openContactWithProduct = (productName: string) => {
    setSelectedProduct(productName);
    setContactOpen(true);
  };

  const handleDropdownEnter = (menuKey: string) => {
    if (dropdownTimeoutRef.current) clearTimeout(dropdownTimeoutRef.current);
    setActiveDropdown(menuKey);
  };

  const handleDropdownLeave = () => {
    dropdownTimeoutRef.current = setTimeout(() => {
      setActiveDropdown(null);
    }, 180);
  };

  const nextProject = () => setActiveProject((i) => (i + 1) % projects.length);
  const prevProject = () => setActiveProject((i) => (i - 1 + projects.length) % projects.length);

  const navItems = [
    { label: "Home", href: "#home", active: true },
    { label: "Technology", href: "#technology", menuKey: "technology" },
    { label: "Products", href: "#products", menuKey: "products" },
    { label: "Projects", href: "#projects" },
    { label: "Industries", href: "#industries" },
    { label: "About", href: "#about" },
    { label: "Contact", href: "#contact", isContact: true },
  ];

  return (
    <div className="min-h-screen bg-white text-slate-900 selection:bg-blue-600 selection:text-white" id="home">
      {/* Contact & Consultation Modal */}
      <ContactModal
        open={contactOpen}
        onOpenChange={setContactOpen}
        defaultProduct={selectedProduct}
      />

      {/* =====================================================================
          1. STICKY HEADER & MEGA MENU
          ===================================================================== */}
      <header className={`site-header ${isScrolled || mobileOpen ? "scrolled" : ""}`}>
        <div className="site-shell header-inner">
          <BrandLockup inverse />

          {/* Desktop Navigation */}
          <nav className="desktop-nav" aria-label="Primary navigation">
            {navItems.map((item) => {
              if (item.menuKey) {
                const isOpen = activeDropdown === item.menuKey;

                return (
                  <div
                    className="nav-item-wrap"
                    key={item.label}
                    onMouseEnter={() => handleDropdownEnter(item.menuKey!)}
                    onMouseLeave={handleDropdownLeave}
                  >
                    <a
                      href={item.href}
                      className={`nav-link ${isOpen ? "active" : ""}`}
                      onClick={(e) => {
                        e.preventDefault();
                        setActiveDropdown((prev) => (prev === item.menuKey ? null : item.menuKey));
                      }}
                      aria-expanded={isOpen}
                    >
                      <span>{item.label}</span>
                      <ChevronDown
                        size={12}
                        className={`transition-transform duration-200 ${isOpen ? "rotate-180 text-blue-400" : ""}`}
                        aria-hidden="true"
                      />
                    </a>

                    {/* Technology Dropdown */}
                    {item.menuKey === "technology" && (
                      <AnimatePresence>
                        {isOpen && (
                          <motion.div
                            className="product-popover"
                            initial={{ opacity: 0, y: 10, scale: 0.96 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: 8, scale: 0.96 }}
                            transition={{ duration: 0.18 }}
                          >
                            <div className="flex items-center justify-between pb-2 mb-2 border-b border-blue-500/20">
                              <p className="text-[10px] font-bold text-blue-400 tracking-wider uppercase font-['Manrope']">
                                CORE CAPABILITIES
                              </p>
                              <span className="text-[9px] text-slate-400">Engineering</span>
                            </div>

                            <div className="space-y-1">
                              {capabilities.map(({ title, icon: Icon }) => (
                                <a
                                  key={title}
                                  href="#technology"
                                  onClick={() => setActiveDropdown(null)}
                                  className="w-full text-left popover-link group flex items-center justify-between cursor-pointer"
                                >
                                  <div className="flex items-center gap-2.5">
                                    <Icon size={16} className="text-blue-400 group-hover:text-cyan-300 transition-colors" />
                                    <span className="font-semibold text-slate-200 group-hover:text-white">
                                      {title}
                                    </span>
                                  </div>
                                  <ArrowRight size={12} className="opacity-0 group-hover:opacity-100 -translate-x-1 group-hover:translate-x-0 text-blue-400 transition-all" />
                                </a>
                              ))}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    )}

                    {/* Products Dropdown */}
                    {item.menuKey === "products" && (
                      <AnimatePresence>
                        {isOpen && (
                          <motion.div
                            className="product-popover"
                            initial={{ opacity: 0, y: 10, scale: 0.96 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: 8, scale: 0.96 }}
                            transition={{ duration: 0.18 }}
                          >
                            <div className="flex items-center justify-between pb-2 mb-2 border-b border-blue-500/20">
                              <p className="text-[10px] font-bold text-blue-400 tracking-wider uppercase font-['Manrope']">
                                MOSTECH ECOSYSTEM
                              </p>
                              <span className="text-[9px] text-slate-400">Enterprise Suite</span>
                            </div>

                            <div className="space-y-1">
                              {productMenu.map(({ title, sub, icon: Icon }) => (
                                <button
                                  key={title}
                                  type="button"
                                  onClick={() => {
                                    setActiveDropdown(null);
                                    openContactWithProduct(title);
                                  }}
                                  className="w-full text-left popover-link group flex items-center justify-between cursor-pointer"
                                >
                                  <div className="flex items-center gap-2.5">
                                    <Icon size={16} className="text-blue-400 group-hover:text-cyan-300 transition-colors" />
                                    <span className="font-semibold text-slate-200 group-hover:text-white">
                                      {title}
                                      {sub && <em className="text-blue-400 ml-1 font-mono text-[10px]">({sub})</em>}
                                    </span>
                                  </div>
                                  <ArrowRight size={12} className="opacity-0 group-hover:opacity-100 -translate-x-1 group-hover:translate-x-0 text-blue-400 transition-all" />
                                </button>
                              ))}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    )}
                  </div>
                );
              }

              if (item.isContact) {
                return (
                  <button
                    key={item.label}
                    type="button"
                    onClick={() => openContactWithProduct("General Enterprise Inquiry")}
                    className="nav-link cursor-pointer"
                  >
                    {item.label}
                  </button>
                );
              }

              return (
                <a
                  href={item.href}
                  key={item.label}
                  className={`nav-link ${item.active ? "active" : ""}`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          {/* Desktop CTA */}
          <button
            type="button"
            onClick={() => openContactWithProduct("Executive Consultation")}
            className="header-talk"
          >
            <span>Let&apos;s Talk</span>
            <ArrowRight size={14} />
          </button>

          {/* Mobile Menu Button */}
          <button
            className="menu-toggle"
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation Drawer Overlay & Content */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              className="mobile-drawer-overlay"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setMobileOpen(false)}
            >
              <motion.nav
                className="mobile-drawer-content"
                initial={{ y: -16, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -16, opacity: 0 }}
                transition={{ duration: 0.22 }}
                onClick={(e) => e.stopPropagation()}
                aria-label="Mobile navigation"
              >
                <div className="mobile-nav-links">
                  <a
                    href="#home"
                    onClick={() => setMobileOpen(false)}
                    className="mobile-nav-item"
                  >
                    <span>Home</span>
                    <ArrowRight size={14} className="text-blue-400 opacity-60" />
                  </a>

                  <a
                    href="#technology"
                    onClick={() => setMobileOpen(false)}
                    className="mobile-nav-item"
                  >
                    <span>Technology &amp; Capabilities</span>
                    <ArrowRight size={14} className="text-blue-400 opacity-60" />
                  </a>

                  {/* Products & Solutions Accordion */}
                  <div className="mobile-accordion">
                    <button
                      type="button"
                      onClick={() => setMobileProductsOpen(!mobileProductsOpen)}
                      className="mobile-nav-item mobile-accordion-trigger"
                    >
                      <span>Products &amp; Solutions</span>
                      <ChevronDown
                        size={16}
                        className={`transition-transform duration-200 text-blue-400 ${mobileProductsOpen ? "rotate-180 text-cyan-300" : ""}`}
                      />
                    </button>
                    {mobileProductsOpen && (
                      <div className="mobile-sub-menu">
                        {productMenu.map(({ title, sub, icon: Icon }) => (
                          <button
                            key={title}
                            type="button"
                            onClick={() => {
                              setMobileOpen(false);
                              openContactWithProduct(title);
                            }}
                            className="mobile-sub-item"
                          >
                            <Icon size={14} className="text-blue-400" />
                            <span className="font-semibold text-slate-200">
                              {title}
                              {sub && <em className="text-blue-400 ml-1.5 text-[10.5px] not-italic">({sub})</em>}
                            </span>
                          </button>
                        ))}
                      </div>
                    )}
                  </div>

                  <a
                    href="#projects"
                    onClick={() => setMobileOpen(false)}
                    className="mobile-nav-item"
                  >
                    <span>Projects &amp; Case Studies</span>
                    <ArrowRight size={14} className="text-blue-400 opacity-60" />
                  </a>

                  <a
                    href="#industries"
                    onClick={() => setMobileOpen(false)}
                    className="mobile-nav-item"
                  >
                    <span>Industries We Empower</span>
                    <ArrowRight size={14} className="text-blue-400 opacity-60" />
                  </a>

                  <a
                    href="#about"
                    onClick={() => setMobileOpen(false)}
                    className="mobile-nav-item"
                  >
                    <span>Global Network &amp; About</span>
                    <ArrowRight size={14} className="text-blue-400 opacity-60" />
                  </a>

                  <div className="pt-2">
                    <button
                      type="button"
                      onClick={() => {
                        setMobileOpen(false);
                        openContactWithProduct("Mobile Consultation");
                      }}
                      className="mobile-talk-btn"
                    >
                      <span>Let&apos;s Talk</span>
                      <ArrowRight size={15} />
                    </button>
                  </div>
                </div>
              </motion.nav>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* =====================================================================
          2. HERO SECTION
          ===================================================================== */}
      <section className="hero-section" aria-labelledby="hero-title">
        <div className="hero-art" aria-hidden="true">
          <img
            src={ASSETS.hero}
            alt="Futuristic Dubai corporate tech skyline with holographic globe, VR user and robotic arm"
            fetchPriority="high"
          />
        </div>
        <div className="hero-grid" aria-hidden="true" />

        <div className="site-shell hero-content">
          <motion.div
            className="hero-copy"
            initial={reduceMotion ? {} : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
          >
            <div className="hero-kicker">
              <span>DUBAI</span>
              <span className="text-blue-400">•</span>
              <span>GLOBAL</span>
              <span className="text-blue-400">•</span>
              <span>INNOVATION</span>
            </div>

            <h1 id="hero-title">
              BUILDING THE
              <br />
              FUTURE OF
              <br />
              <strong>DIGITAL BUSINESS</strong>
            </h1>

            <p className="hero-description">
              We engineer intelligent software, immersive technologies, and digital solutions that help
              businesses move faster, work smarter, and grow globally.
            </p>

            <div className="hero-actions">
              <button
                type="button"
                onClick={() => openContactWithProduct("Explore Solutions Consultation")}
                className="cta-button cta-solid cursor-pointer"
              >
                <span>Explore Our Solutions</span>
                <ArrowRight size={15} />
              </button>

              <a href="#projects" className="cta-button cta-outline">
                <span>View Our Projects</span>
                <ArrowRight size={15} />
              </a>
            </div>

            <div className="hero-bottom-kicker">
              DUBAI • GLOBAL • INNOVATION
            </div>
          </motion.div>
        </div>

        <div className="hero-bottom-fade" aria-hidden="true" />
      </section>

      {/* =====================================================================
          3. GLOBAL NETWORK & INFRASTRUCTURE SECTION (WHITE BG + RIGHT MAP)
          ===================================================================== */}
      <section className="global-network-section" id="about">
        <div className="network-bg-glow" aria-hidden="true" />
        
        <div className="site-shell network-layout relative-z">
          {/* Left Column: Copy, Headlines, Feature Badges & CTAs */}
          <div className="network-copy">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/25 text-blue-600 text-[11px] font-bold uppercase tracking-wider mb-4 shadow-xs">
              <Sparkles size={13} className="text-blue-600" />
              <span>GLOBAL NETWORK</span>
            </div>

            <h2 className="network-heading">
              Global by <span className="network-gradient-text">Scale.</span>
              <br />
              Connected by <span className="network-gradient-text">Purpose.</span>
            </h2>

            <p className="network-lead">
              Our high-performance infrastructure connects businesses across 50+ nations with exceptional uptime and ultra-low latency.
            </p>

            {/* Feature Highlights */}
            <div className="space-y-3 mb-8">
              <div className="flex items-start gap-3.5 p-3.5 rounded-xl bg-white border border-slate-200/80 shadow-[0_4px_16px_rgba(22,125,255,0.04)] hover:border-blue-300 hover:shadow-[0_8px_24px_rgba(22,125,255,0.08)] transition-all">
                <div className="w-9 h-9 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center flex-shrink-0 mt-0.5 border border-blue-100">
                  <Globe size={18} />
                </div>
                <div>
                  <h4 className="text-slate-900 text-xs font-bold font-['Manrope']">Cross-Border Data Fabric</h4>
                  <p className="text-slate-600 text-[11.5px] leading-relaxed mt-0.5">Sub-35ms routing across EMEA, APAC, and Americas enterprise hubs.</p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 p-3.5 rounded-xl bg-white border border-slate-200/80 shadow-[0_4px_16px_rgba(22,125,255,0.04)] hover:border-blue-300 hover:shadow-[0_8px_24px_rgba(22,125,255,0.08)] transition-all">
                <div className="w-9 h-9 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center flex-shrink-0 mt-0.5 border border-emerald-100">
                  <ShieldCheck size={18} />
                </div>
                <div>
                  <h4 className="text-slate-900 text-xs font-bold font-['Manrope']">Enterprise-Grade Sovereignty</h4>
                  <p className="text-slate-600 text-[11.5px] leading-relaxed mt-0.5">Tier-IV high availability, regional data compliance &amp; zero-trust governance.</p>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-3 flex-wrap">
              <button
                type="button"
                onClick={() => openContactWithProduct("Discover Our Journey Consultation")}
                className="cta-button cta-solid cursor-pointer"
              >
                <span>Discover Our Journey</span>
                <ArrowRight size={14} />
              </button>

              <button
                type="button"
                onClick={() => openContactWithProduct("Global Infrastructure Consultation")}
                className="cta-button cta-outline cursor-pointer"
              >
                <span>Global Infrastructure</span>
                <ArrowRight size={14} />
              </button>
            </div>
          </div>

          {/* Right Column: High-Tech Global Network Map Card */}
          <div className="network-map-column">
            <WorldMapVisual />
          </div>
        </div>
      </section>

      {/* =====================================================================
          4. CAPABILITIES SECTION (BENTO GRID)
          ===================================================================== */}
      <section className="capabilities-section" id="technology">
        <div className="site-shell relative-z">
          <SectionHeading
            eyebrow="OUR CAPABILITIES"
            light
            title={
              <>
                TECHNOLOGY THAT
                <br />
                MOVES BUSINESS FORWARD
              </>
            }
            className="centered-heading"
          />

          <div className="capabilities-layout">
            {/* Left 3 cards */}
            <article className="capability-card">
              <BrainCircuit size={26} />
              <h3>AI &amp; Automation</h3>
            </article>

            {/* Featured Software Engineering Card (2x2 Center on Desktop) */}
            <article className="capability-card featured-capability">
              <div className="featured-capability-content">
                <Code2 size={28} className="text-blue-400" />
                <h3>Software Engineering</h3>
                <p>Scalable, secure and high-performance software solutions built for the future.</p>
                <button
                  type="button"
                  onClick={() => openContactWithProduct("Software Engineering Consultation")}
                  className="inline-flex items-center gap-1.5 text-blue-400 hover:text-cyan-300 font-bold text-xs mt-3 cursor-pointer"
                >
                  <span>Explore More</span>
                  <ArrowRight size={13} />
                </button>
              </div>
              <img
                src={ASSETS.platform}
                alt="Software Engineering Architecture"
                className="featured-capability-art"
                loading="lazy"
              />
            </article>

            {/* Right Cards */}
            <article className="capability-card">
              <Glasses size={26} />
              <h3>VR &amp; Immersive Technology</h3>
            </article>

            <article className="capability-card">
              <CloudCog size={26} />
              <h3>Cloud &amp; Digital Platforms</h3>
            </article>

            <article className="capability-card">
              <Bot size={26} />
              <h3>Robotics</h3>
            </article>

            <article className="capability-card">
              <BarChart3 size={26} />
              <h3>Data &amp; Analytics</h3>
            </article>

            <article className="capability-card">
              <Building2 size={26} />
              <h3>Enterprise Solutions</h3>
            </article>

            <article className="capability-card">
              <Network size={26} />
              <h3>Digital Transformation</h3>
            </article>
          </div>

          <div className="center-cta">
            <button
              type="button"
              onClick={() => openContactWithProduct("Capabilities Overview Consultation")}
              className="cta-button cta-solid cursor-pointer"
            >
              <span>Explore Our Technology</span>
              <ArrowRight size={15} />
            </button>
          </div>
        </div>
      </section>

      {/* =====================================================================
          5. DIGITAL PRODUCTS SECTION (MODERN ENTERPRISE SUITE)
          ===================================================================== */}
      <section className="products-section" id="products">
        <div className="products-bg-glow" aria-hidden="true" />
        <div className="site-shell relative-z">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-600 text-[11px] font-bold uppercase tracking-wider mb-3.5 shadow-xs">
              <Sparkles size={12} className="text-blue-600" />
              <span>PROPRIETARY ENTERPRISE ECOSYSTEM</span>
            </div>
            <h2 className="text-2xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight font-['Manrope']">
              Powerful Software Built to <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-700 bg-clip-text text-transparent">Scale.</span>
            </h2>
            <p className="text-slate-600 text-xs sm:text-sm mt-3 leading-relaxed max-w-xl mx-auto">
              Integrated, secure and modular business applications engineered to simplify operations, empower teams, and unlock compound efficiency.
            </p>
          </div>

          <div className="products-grid-modern">
            {products.map((product) => {
              const Icon = product.icon;
              return (
                <article
                  className="product-card-modern group cursor-pointer"
                  key={product.title}
                  onClick={() => openContactWithProduct(product.title)}
                >
                  {/* Top Gradient Accent Bar */}
                  <div className={`product-card-top-bar bg-gradient-to-r ${product.gradient}`} />

                  <div className="product-card-inner">
                    {/* Header Row: Icon + Badge */}
                    <div className="flex items-center justify-between gap-3 mb-3.5">
                      <div className={`product-icon-modern bg-gradient-to-br ${product.gradient} shadow-md`}>
                        <Icon size={20} className="text-white" />
                      </div>
                      <span className="product-tag-modern font-mono text-[10px] font-bold px-2.5 py-1 rounded-full bg-slate-100 border border-slate-200/80 text-slate-700">
                        {product.tag}
                      </span>
                    </div>

                    {/* Titles */}
                    <p className="product-category-text">{product.category}</p>
                    <h3 className="product-title-text">{product.title}</h3>
                    <p className="product-desc-text">{product.description}</p>

                    {/* Key Features Pill List */}
                    <div className="product-features-list">
                      {product.features.map((feat) => (
                        <span key={feat} className="product-feature-pill">
                          <Check size={11} className="text-blue-600 flex-shrink-0" />
                          <span>{feat}</span>
                        </span>
                      ))}
                    </div>

                    {/* Card Action Link */}
                    <div className="product-card-footer">
                      <span className="product-explore-text">
                        <span>Explore Platform</span>
                        <ArrowRight size={13} className="group-hover:translate-x-1 transition-transform" />
                      </span>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          <div className="center-cta mt-9">
            <button
              type="button"
              onClick={() => openContactWithProduct("Full Enterprise Suite Demo")}
              className="cta-button cta-solid cursor-pointer"
            >
              <span>Request Full Suite Demo</span>
              <ArrowRight size={15} />
            </button>
          </div>
        </div>
      </section>

      {/* =====================================================================
          6. INDUSTRIES WE EMPOWER
          ===================================================================== */}
      <section className="industries-section" id="industries">
        <div className="industries-bg-glow" aria-hidden="true" />
        <div className="site-shell relative-z">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-500/15 border border-blue-500/30 text-cyan-300 text-[11px] font-bold uppercase tracking-wider mb-3.5 shadow-[0_0_15px_rgba(0,210,255,0.12)]">
              <Sparkles size={12} className="text-cyan-400" />
              <span>Tailored Sector Solutions</span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight font-['Manrope']">
              Engineered for Every <span className="bg-gradient-to-r from-cyan-300 via-blue-400 to-blue-500 bg-clip-text text-transparent">Industry</span>
            </h2>
            <p className="text-slate-300 text-xs sm:text-sm mt-3 leading-relaxed">
              Purpose-built enterprise software, AI automation, and digital platforms customized for domain-specific workflows and regional compliance.
            </p>
          </div>

          <div className="industry-grid-modern">
            {industries.map(({ label, sub, icon: Icon }) => (
              <button
                type="button"
                onClick={() => openContactWithProduct(`${label} Industry Solution`)}
                className="industry-card-modern group cursor-pointer"
                key={label}
              >
                <div className="industry-icon-wrapper">
                  <Icon size={22} className="industry-icon" />
                </div>
                <h3 className="industry-label">{label}</h3>
                <span className="industry-sub">{sub}</span>
                
                <div className="industry-hover-arrow">
                  <span>Explore</span>
                  <ArrowRight size={11} className="group-hover:translate-x-0.5 transition-transform" />
                </div>
              </button>
            ))}
          </div>

          <div className="center-cta mt-9">
            <button
              type="button"
              onClick={() => openContactWithProduct("Industry Solutions Consultation")}
              className="cta-button cta-outline cursor-pointer"
            >
              <span>Explore All Industry Solutions</span>
              <ArrowRight size={14} />
            </button>
          </div>
        </div>
      </section>

      {/* =====================================================================
          7. PROJECTS SECTION & INTERACTIVE CAROUSEL
          ===================================================================== */}
      <section className="projects-section" id="projects">
        <div className="projects-bg-glow" aria-hidden="true" />
        <div className="site-shell projects-layout">
          <div className="projects-copy">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-600 text-[11px] font-bold uppercase tracking-wider mb-4">
              <Sparkles size={13} className="text-blue-500" />
              <span>Proven Case Studies</span>
            </div>

            <h2 className="projects-heading">
              Real solutions.
              <br />
              <span className="text-gradient-blue">Real impact.</span>
            </h2>

            <p className="projects-lead">
              We partner with forward-thinking organizations to architect and deploy mission-critical digital systems that accelerate efficiency, scale operations, and deliver measurable ROI.
            </p>

            {/* Micro Highlights */}
            <div className="projects-stats-grid">
              <div className="stat-pill">
                <span className="stat-num">99.9%</span>
                <span className="stat-label">SLA Reliability</span>
              </div>
              <div className="stat-pill">
                <span className="stat-num">150+</span>
                <span className="stat-label">Global Deployments</span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => openContactWithProduct("Enterprise Case Studies Request")}
              className="projects-cta-btn group cursor-pointer"
            >
              <span>Explore All Case Studies</span>
              <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          {/* Carousel Showcase */}
          <div className="carousel-wrap" role="region" aria-label="Featured projects showcase">
            <div
              className="projects-track"
              style={{
                transform: `translateX(-${activeProject * (typeof window !== "undefined" && window.innerWidth < 768 ? 100 : 0)}%)`,
              }}
            >
              {projects.map((project) => (
                <article
                  className="project-card-modern group cursor-pointer"
                  key={project.title}
                  onClick={() => openContactWithProduct(project.title)}
                >
                  <div className="project-card-image-wrap">
                    <img src={project.image} alt={project.title} loading="lazy" />
                    <div className="project-card-gradient-overlay" />
                    
                    {/* Top Floating Badge & Action Indicator */}
                    <div className="project-top-row">
                      <span className={`project-tag-modern bg-gradient-to-r ${project.tagColor}`}>
                        {project.tag}
                      </span>
                      <div className="project-expand-btn">
                        <ArrowRight size={14} />
                      </div>
                    </div>
                  </div>

                  {/* Glassmorphic Info Panel */}
                  <div className="project-glass-panel">
                    <p className="project-client-name">{project.client}</p>
                    <h3 className="project-title-modern">{project.title}</h3>
                    <p className="project-summary-text">{project.summary}</p>
                    
                    <div className="project-meta-footer">
                      <span className="project-metric-badge">
                        ✨ {project.metrics}
                      </span>
                      <span className="project-view-link">
                        <span>Case Details</span>
                        <ArrowRight size={13} className="group-hover:translate-x-0.5 transition-transform" />
                      </span>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            {/* Mobile Carousel Controls (Only on mobile where items slide) */}
            <div className="carousel-controls-modern md:hidden">
              <div className="dots-modern" aria-label="Project slide selection">
                {projects.map((project, index) => (
                  <button
                    type="button"
                    key={project.title}
                    aria-label={`Show ${project.title}`}
                    onClick={() => setActiveProject(index)}
                    className={`dot-modern ${activeProject === index ? "active" : ""} cursor-pointer`}
                  >
                    <span className="dot-fill" />
                  </button>
                ))}
              </div>

              <div className="carousel-nav-btns-modern">
                <button
                  type="button"
                  aria-label="Previous project slide"
                  onClick={prevProject}
                  className="carousel-btn-modern cursor-pointer"
                >
                  <ChevronLeft size={18} />
                </button>
                <button
                  type="button"
                  aria-label="Next project slide"
                  onClick={nextProject}
                  className="carousel-btn-modern cursor-pointer"
                >
                  <ChevronRight size={18} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          8. FUTURE TECHNOLOGY (INNOVATIONS) SECTION
          ===================================================================== */}
      <section className="innovations-section">
        <div className="site-shell innovations-layout">
          <div className="innovations-copy">
            <SectionHeading
              eyebrow="FUTURE IS NOW"
              light
              title={
                <>
                  AI <span>•</span> ROBOTICS <span>•</span> VR <span>•</span> AUTOMATION
                </>
              }
            />
            <p>
              We combine cutting-edge technologies to build immersive, intelligent and automated
              solutions that redefine how businesses operate and grow.
            </p>
            <button
              type="button"
              onClick={() => openContactWithProduct("Emerging Innovations Lab")}
              className="cta-button cta-outline text-white border-blue-400/40 bg-blue-950/40 hover:border-blue-400 hover:bg-blue-900/50 cursor-pointer"
            >
              <span>Explore Innovations</span>
              <ArrowRight size={14} />
            </button>
          </div>

          <div className="innovation-grid">
            {innovationCards.map(({ title, label, image, icon: Icon, desc }) => (
              <article
                className="innovation-card group cursor-pointer"
                key={title}
                onClick={() => openContactWithProduct(title)}
              >
                <img src={image} alt={title} loading="lazy" />
                <div className="innovation-card-overlay" />
                <div className="innovation-card-content">
                  <Icon size={24} className="text-cyan-400 group-hover:scale-110 transition-transform" />
                  <span>{label}</span>
                  <h3>{title}</h3>
                  <p className="text-[10px] text-slate-300 mt-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    {desc}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          9. WHY MOSTECH
          ===================================================================== */}
      <section className="why-section">
        <div className="site-shell why-layout">
          <div className="why-copy">
            <SectionHeading
              eyebrow="WHY MOSTECH"
              title={
                <>
                  Your trusted
                  <br />
                  <strong>technology partner</strong>
                </>
              }
            />
          </div>

          <div className="value-grid">
            {whyValues.map(({ title, icon: Icon, text }) => (
              <article className="value-item" key={title}>
                <div className="icon-wrap">
                  <Icon size={22} />
                </div>
                <div>
                  <h3>{title}</h3>
                  <p className="mt-1">{text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          10. FINAL CONVERSION CTA (DUBAI SKYLINE)
          ===================================================================== */}
      <section className="contact-section" id="contact">
        <div className="site-shell">
          <div className="contact-banner">
            <img
              src={ASSETS.cta}
              alt="Dubai technology skyline at night with Burj Khalifa illuminated"
              loading="lazy"
            />
            <div className="contact-overlay" />
            <div className="contact-content">
              <p className="eyebrow eyebrow-light">READY TO BUILD WHAT&apos;S NEXT?</p>
              <h2>
                READY TO BUILD
                <br />
                WHAT&apos;S NEXT?
              </h2>
              <p>Let&apos;s create technology that drives your business forward.</p>
              <button
                type="button"
                onClick={() => openContactWithProduct("Executive Let's Talk CTA")}
                className="cta-button cta-solid cursor-pointer"
              >
                <span>Let&apos;s Talk</span>
                <ArrowRight size={15} />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          11. FOOTER
          ===================================================================== */}
      <footer className="site-footer">
        <div className="site-shell footer-top">
          {/* Column 1: Brand */}
          <div className="footer-brand">
            <BrandLockup inverse />
            <p>
              Mostech is a Dubai-based global technology company delivering innovative software and
              digital solutions worldwide.
            </p>
            <div className="socials">
              <a href="https://linkedin.com" target="_blank" rel="noreferrer" aria-label="LinkedIn">
                <LinkedinIcon />
              </a>
              <a href="https://facebook.com" target="_blank" rel="noreferrer" aria-label="Facebook">
                <FacebookIcon />
              </a>
              <a href="https://instagram.com" target="_blank" rel="noreferrer" aria-label="Instagram">
                <InstagramIcon />
              </a>
              <a href="https://youtube.com" target="_blank" rel="noreferrer" aria-label="YouTube">
                <YoutubeIcon />
              </a>
            </div>
          </div>

          {/* Column 2: Company */}
          <div className="footer-column">
            <h3>COMPANY</h3>
            <a href="#about">About Us</a>
            <a href="#home">Careers</a>
            <a href="#home">News &amp; Insights</a>
            <button
              type="button"
              onClick={() => openContactWithProduct("Contact Us Footer")}
              className="text-left cursor-pointer"
            >
              Contact Us
            </button>
          </div>

          {/* Column 3: Solutions */}
          <div className="footer-column">
            <h3>SOLUTIONS</h3>
            <a href="#technology">Technology</a>
            <a href="#products">Products</a>
            <a href="#industries">Industries</a>
            <a href="#projects">Projects</a>
          </div>

          {/* Column 4: Products */}
          <div className="footer-column">
            <h3>PRODUCTS</h3>
            {products.map(({ title }) => (
              <button
                key={title}
                type="button"
                onClick={() => openContactWithProduct(title)}
                className="text-left cursor-pointer"
              >
                {title.replace("MOSTECH ", "")}
              </button>
            ))}
          </div>

          {/* Column 5: Contact Info */}
          <div className="footer-contact">
            <h3>Let&apos;s build the future together</h3>
            <a href="tel:+97140000000">
              <Phone size={16} />
              <span>+971 4 000 0000</span>
            </a>
            <a href="mailto:info@mostech.ae">
              <MessageCircle size={16} />
              <span>info@mostech.ae</span>
            </a>
            <p>
              <MapPin size={16} />
              <span>Dubai, United Arab Emirates</span>
            </p>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="site-shell footer-bottom">
          <p>© 2024 MOSTECH. All Rights Reserved.</p>
          <div>
            <a href="#home">Privacy Policy</a>
            <a href="#home">Terms of Use</a>
            <a href="#home">Cookie Policy</a>
          </div>
        </div>
      </footer>

      {/* Floating Back to Top Button */}
      <AnimatePresence>
        {showBackToTop && (
          <motion.button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="back-to-top"
            aria-label="Back to top"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            transition={{ duration: 0.18 }}
          >
            <ArrowUp size={18} />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}
