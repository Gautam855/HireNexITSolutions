"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Menu,
  X,
  ChevronDown,
  GraduationCap,
  FileText,
  UserCheck,
  Terminal,
  Headphones,
  Link2,
  Compass,
  Megaphone,
  Sparkles,
  ArrowRight,
  BarChart3,
  LineChart,
  Microscope,
  Bot,
  Coffee,
  Code2,
  Laptop,
  ClipboardList,
  MessageCircle,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { SERVICES, TRAINING_PROGRAMS, BRAND } from "@/lib/constants";
import { GradientButton } from "./gradient-button";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";

const serviceIcons: Record<string, React.ReactNode> = {
  GraduationCap: <GraduationCap className="w-4 h-4 text-blue-600" />,
  FileText: <FileText className="w-4 h-4 text-blue-600" />,
  UserCheck: <UserCheck className="w-4 h-4 text-blue-600" />,
  Terminal: <Terminal className="w-4 h-4 text-blue-600" />,
  Headphones: <Headphones className="w-4 h-4 text-blue-600" />,
  Linkedin: <Link2 className="w-4 h-4 text-blue-600" />,
  Compass: <Compass className="w-4 h-4 text-blue-600" />,
  Megaphone: <Megaphone className="w-4 h-4 text-blue-600" />,
};

const trainingIcons: Record<string, React.ReactNode> = {
  BarChart3: <BarChart3 className="w-4 h-4 text-cyan-600" />,
  LineChart: <LineChart className="w-4 h-4 text-cyan-600" />,
  Microscope: <Microscope className="w-4 h-4 text-cyan-600" />,
  Bot: <Bot className="w-4 h-4 text-cyan-600" />,
  Coffee: <Coffee className="w-4 h-4 text-cyan-600" />,
  Code2: <Code2 className="w-4 h-4 text-cyan-600" />,
  Laptop: <Laptop className="w-4 h-4 text-cyan-600" />,
  ClipboardList: <ClipboardList className="w-4 h-4 text-cyan-600" />,
};

export function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesDropdownOpen, setServicesDropdownOpen] = useState(false);
  const [trainingDropdownOpen, setTrainingDropdownOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [mobileTrainingOpen, setMobileTrainingOpen] = useState(false);

  const isDarkHero = isHome && !scrolled;

  const servicesTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const trainingTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const handleServicesEnter = () => {
    if (servicesTimeoutRef.current) clearTimeout(servicesTimeoutRef.current);
    if (trainingTimeoutRef.current) clearTimeout(trainingTimeoutRef.current);
    setTrainingDropdownOpen(false);
    setServicesDropdownOpen(true);
  };

  const handleServicesLeave = () => {
    servicesTimeoutRef.current = setTimeout(() => {
      setServicesDropdownOpen(false);
    }, 150);
  };

  const handleTrainingEnter = () => {
    if (trainingTimeoutRef.current) clearTimeout(trainingTimeoutRef.current);
    if (servicesTimeoutRef.current) clearTimeout(servicesTimeoutRef.current);
    setServicesDropdownOpen(false);
    setTrainingDropdownOpen(true);
  };

  const handleTrainingLeave = () => {
    trainingTimeoutRef.current = setTimeout(() => {
      setTrainingDropdownOpen(false);
    }, 150);
  };

  return (
    <>
      <motion.header
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
          scrolled
            ? "bg-white/95 backdrop-blur-xl shadow-lg shadow-navy-900/5 border-b border-gray-200/60"
            : "bg-transparent"
        )}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <nav className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div
            className={cn(
              "flex items-center justify-between transition-all duration-300",
              scrolled ? "h-16" : "h-20"
            )}
          >
            {/* Logo */}
            <Link href="/" className="flex items-center group">
              <div
                className={cn(
                  "rounded-lg px-2.5 py-1 transition-all duration-300",
                  scrolled ? "bg-transparent" : "bg-white/95 shadow-sm backdrop-blur-sm"
                )}
              >
                <Image
                  src="/new_logo.png"
                  alt="Hire Nex IT Solutions"
                  width={150}
                  height={100}
                  className="h-9 sm:h-11 w-auto object-contain"
                  priority
                />
              </div>
            </Link>

            {/* Desktop Links */}
            <div className="hidden lg:flex items-center gap-1">
              <Link
                href="/"
                className={cn(
                  "px-3.5 py-2 text-sm font-semibold rounded-lg transition-colors",
                  scrolled
                    ? pathname === "/"
                      ? "text-blue-700 bg-blue-50"
                      : "text-navy-900 hover:text-blue-700 hover:bg-blue-50/70"
                    : pathname === "/"
                      ? "text-white bg-white/15"
                      : "text-white/85 hover:text-white hover:bg-white/10"
                )}
              >
                Home
              </Link>

              {/* ─── Services Mega Dropdown ─── */}
              <div
                className="relative"
                onMouseEnter={handleServicesEnter}
                onMouseLeave={handleServicesLeave}
              >
                <Link
                  href="/services"
                  className={cn(
                    "px-3.5 py-2 text-sm font-semibold rounded-lg transition-colors flex items-center gap-1.5",
                    scrolled
                      ? pathname.startsWith("/services")
                        ? "text-blue-700 bg-blue-50"
                        : "text-navy-900 hover:text-blue-700 hover:bg-blue-50/70"
                      : pathname.startsWith("/services")
                        ? "text-white bg-white/15"
                        : "text-white/85 hover:text-white hover:bg-white/10",
                    servicesDropdownOpen &&
                    (scrolled ? "text-blue-700 bg-blue-50" : "text-white bg-white/15")
                  )}
                >
                  <span>Services</span>
                  <ChevronDown
                    className={cn(
                      "w-4 h-4 transition-transform duration-200",
                      servicesDropdownOpen && "rotate-180"
                    )}
                  />
                </Link>

                <AnimatePresence>
                  {servicesDropdownOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 10, scale: 0.98 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 8, scale: 0.98 }}
                      transition={{ duration: 0.2 }}
                      className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-[620px] rounded-2xl bg-white shadow-2xl border border-gray-200/80 p-5 overflow-hidden z-50"
                    >
                      <div className="flex items-center justify-between pb-3 mb-3 border-b border-gray-100">
                        <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-blue-700">
                          <Sparkles className="w-3.5 h-3.5" />
                          Specialized IT Services
                        </div>
                        <Link
                          href="/services"
                          onClick={() => setServicesDropdownOpen(false)}
                          className="text-xs font-semibold text-blue-700 hover:text-blue-800 flex items-center gap-1"
                        >
                          View All Services Overview
                          <ArrowRight className="w-3 h-3" />
                        </Link>
                      </div>

                      <div className="grid grid-cols-2 gap-2">
                        {SERVICES.map((service) => (
                          <Link
                            key={service.slug}
                            href={`/services/${service.slug}`}
                            onClick={() => setServicesDropdownOpen(false)}
                            className="group p-2.5 rounded-xl hover:bg-blue-50/60 transition-all duration-200 flex items-start gap-3 border border-transparent hover:border-blue-100"
                          >
                            <div className="p-2 rounded-lg bg-gray-50 border border-gray-200/60 group-hover:bg-brand-gradient group-hover:text-white group-hover:border-transparent transition-all shrink-0 mt-0.5">
                              {serviceIcons[service.icon]}
                            </div>
                            <div className="overflow-hidden">
                              <div className="flex items-center gap-1.5">
                                <span className="text-xs font-heading font-semibold text-navy-900 group-hover:text-blue-700 transition-colors truncate">
                                  {service.title}
                                </span>
                                {service.popular && (
                                  <span className="px-1.5 py-0.2 rounded-full bg-cyan-100 text-[9px] font-bold text-cyan-800 shrink-0">
                                    Popular
                                  </span>
                                )}
                              </div>
                              <p className="text-[11px] text-gray-500 line-clamp-1 mt-0.5 group-hover:text-gray-600">
                                {service.description}
                              </p>
                            </div>
                          </Link>
                        ))}
                      </div>

                      <div className="mt-3 pt-3 border-t border-gray-100 bg-gray-50/80 -mx-5 -mb-5 px-5 py-2.5 flex items-center justify-between text-xs text-gray-500">
                        <span>Need tailored guidance?</span>
                        <Link
                          href="/contact"
                          onClick={() => setServicesDropdownOpen(false)}
                          className="font-semibold text-blue-700 hover:underline"
                        >
                          Book a 1-on-1 Consultation &rarr;
                        </Link>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* ─── Training Mega Dropdown ─── */}
              <div
                className="relative"
                onMouseEnter={handleTrainingEnter}
                onMouseLeave={handleTrainingLeave}
              >
                <Link
                  href="/training"
                  className={cn(
                    "px-3.5 py-2 text-sm font-semibold rounded-lg transition-colors flex items-center gap-1.5",
                    scrolled
                      ? pathname.startsWith("/training")
                        ? "text-blue-700 bg-blue-50"
                        : "text-navy-900 hover:text-blue-700 hover:bg-blue-50/70"
                      : pathname.startsWith("/training")
                        ? "text-white bg-white/15"
                        : "text-white/85 hover:text-white hover:bg-white/10",
                    trainingDropdownOpen &&
                    (scrolled ? "text-blue-700 bg-blue-50" : "text-white bg-white/15")
                  )}
                >
                  <span>Training</span>
                  <ChevronDown
                    className={cn(
                      "w-4 h-4 transition-transform duration-200",
                      trainingDropdownOpen && "rotate-180"
                    )}
                  />
                </Link>

                <AnimatePresence>
                  {trainingDropdownOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 10, scale: 0.98 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 8, scale: 0.98 }}
                      transition={{ duration: 0.2 }}
                      className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-[620px] rounded-2xl bg-white shadow-2xl border border-gray-200/80 p-5 overflow-hidden z-50"
                    >
                      <div className="flex items-center justify-between pb-3 mb-3 border-b border-gray-100">
                        <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-blue-700">
                          <GraduationCap className="w-3.5 h-3.5" />
                          Job-Oriented Training Tracks
                        </div>
                        <Link
                          href="/training"
                          onClick={() => setTrainingDropdownOpen(false)}
                          className="text-xs font-semibold text-blue-700 hover:text-blue-800 flex items-center gap-1"
                        >
                          View All Training Programs
                          <ArrowRight className="w-3 h-3" />
                        </Link>
                      </div>

                      <div className="grid grid-cols-2 gap-2">
                        {TRAINING_PROGRAMS.map((prog) => (
                          <Link
                            key={prog.slug}
                            href={`/training/${prog.slug}`}
                            onClick={() => setTrainingDropdownOpen(false)}
                            className="group p-2.5 rounded-xl hover:bg-blue-50/60 transition-all duration-200 flex items-start gap-3 border border-transparent hover:border-blue-100"
                          >
                            <div className="p-2 rounded-lg bg-gray-50 border border-gray-200/60 group-hover:bg-brand-gradient group-hover:text-white group-hover:border-transparent transition-all shrink-0 mt-0.5">
                              {trainingIcons[prog.icon]}
                            </div>
                            <div className="overflow-hidden">
                              <div className="flex items-center gap-1.5">
                                <span className="text-xs font-heading font-semibold text-navy-900 group-hover:text-blue-700 transition-colors truncate">
                                  {prog.title}
                                </span>
                                {prog.tag && (
                                  <span className="px-1.5 py-0.2 rounded-full bg-cyan-100 text-[9px] font-bold text-cyan-800 shrink-0">
                                    {prog.tag}
                                  </span>
                                )}
                              </div>
                              <p className="text-[11px] text-gray-500 line-clamp-1 mt-0.5">
                                {prog.duration || "8-12 Weeks"} • {prog.category}
                              </p>
                            </div>
                          </Link>
                        ))}
                      </div>

                      <div className="mt-3 pt-3 border-t border-gray-100 bg-gray-50/80 -mx-5 -mb-5 px-5 py-2.5 flex items-center justify-between text-xs text-gray-500">
                        <span>Looking for customized cohort training?</span>
                        <Link
                          href="/contact"
                          onClick={() => setTrainingDropdownOpen(false)}
                          className="font-semibold text-blue-700 hover:underline"
                        >
                          Request Syllabus & Demo &rarr;
                        </Link>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <Link
                href="/about"
                className={cn(
                  "px-3.5 py-2 text-sm font-semibold rounded-lg transition-colors",
                  scrolled
                    ? pathname === "/about"
                      ? "text-blue-700 bg-blue-50"
                      : "text-navy-900 hover:text-blue-700 hover:bg-blue-50/70"
                    : pathname === "/about"
                      ? "text-white bg-white/15"
                      : "text-white/85 hover:text-white hover:bg-white/10"
                )}
              >
                About
              </Link>

              <Link
                href="/blog"
                className={cn(
                  "px-3.5 py-2 text-sm font-semibold rounded-lg transition-colors",
                  scrolled
                    ? pathname.startsWith("/blog")
                      ? "text-blue-700 bg-blue-50"
                      : "text-navy-900 hover:text-blue-700 hover:bg-blue-50/70"
                    : pathname.startsWith("/blog")
                      ? "text-white bg-white/15"
                      : "text-white/85 hover:text-white hover:bg-white/10"
                )}
              >
                Blog
              </Link>

              <Link
                href="/contact"
                className={cn(
                  "px-3.5 py-2 text-sm font-semibold rounded-lg transition-colors",
                  scrolled
                    ? pathname === "/contact"
                      ? "text-blue-700 bg-blue-50"
                      : "text-navy-900 hover:text-blue-700 hover:bg-blue-50/70"
                    : pathname === "/contact"
                      ? "text-white bg-white/15"
                      : "text-white/85 hover:text-white hover:bg-white/10"
                )}
              >
                Contact
              </Link>
            </div>

            {/* Desktop CTA + Mobile Toggle */}
            <div className="flex items-center gap-3">
              <div className="hidden lg:block">
                <GradientButton href="/contact" size="sm">
                  Join Talent Pool
                </GradientButton>
              </div>

              {/* Mobile Hamburger */}
              <button
                onClick={() => setMobileOpen(!mobileOpen)}
                className={cn(
                  "lg:hidden flex items-center justify-center w-10 h-10 rounded-lg transition-colors cursor-pointer",
                  scrolled ? "text-navy-900 hover:bg-gray-100" : "text-white hover:bg-white/10"
                )}
                aria-label="Toggle menu"
              >
                {mobileOpen ? (
                  <X className="w-5 h-5" />
                ) : (
                  <Menu className="w-5 h-5" />
                )}
              </button>
            </div>
          </div>
        </nav>
      </motion.header>

      {/* ─── Mobile Drawer ─── */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            {/* Overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-40 bg-navy-950/60 backdrop-blur-sm lg:hidden"
              onClick={() => setMobileOpen(false)}
            />
            {/* Drawer */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 bottom-0 z-50 w-80 max-w-[85vw] bg-white shadow-2xl lg:hidden flex flex-col justify-between overflow-y-auto"
            >
              <div>
                <div className="flex items-center justify-between p-5 border-b border-gray-200">
                  <div className="flex items-center gap-2">
                    <Image
                      src="/new_logo.png"
                      alt="Hire Nex"
                      width={120}
                      height={80}
                      className="h-8 w-auto object-contain"
                    />
                  </div>
                  <button
                    onClick={() => setMobileOpen(false)}
                    className="w-9 h-9 flex items-center justify-center rounded-lg hover:bg-gray-100 transition-colors cursor-pointer"
                    aria-label="Close menu"
                  >
                    <X className="w-5 h-5 text-navy-900" />
                  </button>
                </div>

                <div className="flex flex-col p-4 gap-1">
                  <Link
                    href="/"
                    onClick={() => setMobileOpen(false)}
                    className="px-4 py-2.5 text-sm font-medium text-gray-700 hover:text-blue-700 rounded-xl hover:bg-blue-50 transition-colors"
                  >
                    Home
                  </Link>

                  {/* Expandable Mobile Services Submenu */}
                  <div className="rounded-xl overflow-hidden">
                    <div className="flex items-center justify-between px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-blue-50 rounded-xl transition-colors">
                      <Link
                        href="/services"
                        onClick={() => setMobileOpen(false)}
                        className="flex-1 text-navy-900 font-semibold"
                      >
                        Services
                      </Link>
                      <button
                        onClick={(e) => {
                          e.preventDefault();
                          setMobileServicesOpen(!mobileServicesOpen);
                        }}
                        className="p-1 text-gray-500 hover:text-blue-700 cursor-pointer"
                        aria-label="Toggle services list"
                      >
                        <ChevronDown
                          className={cn(
                            "w-4 h-4 transition-transform duration-200",
                            mobileServicesOpen && "rotate-180"
                          )}
                        />
                      </button>
                    </div>

                    <AnimatePresence>
                      {mobileServicesOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.25 }}
                          className="pl-4 pr-2 py-1 space-y-1 bg-gray-50/80 rounded-xl mt-1"
                        >
                          {SERVICES.map((s) => (
                            <Link
                              key={s.slug}
                              href={`/services/${s.slug}`}
                              onClick={() => setMobileOpen(false)}
                              className="flex items-center gap-2.5 px-3 py-2 text-xs font-medium text-gray-600 hover:text-blue-700 hover:bg-white rounded-lg transition-colors"
                            >
                              <span className="p-1 rounded bg-white border border-gray-200 shrink-0">
                                {serviceIcons[s.icon]}
                              </span>
                              <span className="truncate">{s.title}</span>
                            </Link>
                          ))}
                          <Link
                            href="/services"
                            onClick={() => setMobileOpen(false)}
                            className="block px-3 py-2 text-xs font-bold text-blue-700 hover:underline"
                          >
                            &rarr; View All Services Page
                          </Link>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  {/* Expandable Mobile Training Submenu */}
                  <div className="rounded-xl overflow-hidden">
                    <div className="flex items-center justify-between px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-blue-50 rounded-xl transition-colors">
                      <Link
                        href="/training"
                        onClick={() => setMobileOpen(false)}
                        className="flex-1 text-navy-900 font-semibold"
                      >
                        Training
                      </Link>
                      <button
                        onClick={(e) => {
                          e.preventDefault();
                          setMobileTrainingOpen(!mobileTrainingOpen);
                        }}
                        className="p-1 text-gray-500 hover:text-blue-700 cursor-pointer"
                        aria-label="Toggle training tracks list"
                      >
                        <ChevronDown
                          className={cn(
                            "w-4 h-4 transition-transform duration-200",
                            mobileTrainingOpen && "rotate-180"
                          )}
                        />
                      </button>
                    </div>

                    <AnimatePresence>
                      {mobileTrainingOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.25 }}
                          className="pl-4 pr-2 py-1 space-y-1 bg-gray-50/80 rounded-xl mt-1"
                        >
                          {TRAINING_PROGRAMS.map((prog) => (
                            <Link
                              key={prog.slug}
                              href={`/training/${prog.slug}`}
                              onClick={() => setMobileOpen(false)}
                              className="flex items-center gap-2.5 px-3 py-2 text-xs font-medium text-gray-600 hover:text-blue-700 hover:bg-white rounded-lg transition-colors"
                            >
                              <span className="p-1 rounded bg-white border border-gray-200 shrink-0">
                                {trainingIcons[prog.icon]}
                              </span>
                              <span className="truncate">{prog.title}</span>
                            </Link>
                          ))}
                          <Link
                            href="/training"
                            onClick={() => setMobileOpen(false)}
                            className="block px-3 py-2 text-xs font-bold text-blue-700 hover:underline"
                          >
                            &rarr; View All Training Programs
                          </Link>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  <Link
                    href="/about"
                    onClick={() => setMobileOpen(false)}
                    className="px-4 py-2.5 text-sm font-medium text-gray-700 hover:text-blue-700 rounded-xl hover:bg-blue-50 transition-colors"
                  >
                    About
                  </Link>

                  <Link
                    href="/blog"
                    onClick={() => setMobileOpen(false)}
                    className="px-4 py-2.5 text-sm font-medium text-gray-700 hover:text-blue-700 rounded-xl hover:bg-blue-50 transition-colors"
                  >
                    Blog
                  </Link>

                  <Link
                    href="/contact"
                    onClick={() => setMobileOpen(false)}
                    className="px-4 py-2.5 text-sm font-medium text-gray-700 hover:text-blue-700 rounded-xl hover:bg-blue-50 transition-colors"
                  >
                    Contact
                  </Link>
                </div>
              </div>

              {/* Mobile Drawer Bottom CTA & Contacts */}
              <div className="p-4 border-t border-gray-200 space-y-2.5 bg-gray-50">
                <GradientButton
                  href="/contact"
                  className="w-full justify-center"
                  onClick={() => setMobileOpen(false)}
                >
                  Join Talent Pool &rarr;
                </GradientButton>

                <a
                  href={`https://wa.me/${BRAND.whatsapp.replace(/[^0-9]/g, "")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition-colors shadow-xs"
                >
                  <MessageCircle className="w-4 h-4" />
                  Chat on WhatsApp
                </a>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
