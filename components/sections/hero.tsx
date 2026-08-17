"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  Sparkles,
  CheckCircle2,
  Star,
  Users,
  ShieldCheck,
  TrendingUp,
  Award,
  PhoneCall,
  MessageCircle,
  Clock,
  Briefcase,
  Layers,
  ChevronRight,
  ChevronLeft,
  Zap,
  Building2,
} from "lucide-react";
import { GradientButton } from "@/components/gradient-button";
import { PixelParticles } from "@/components/pixel-particles";
import { BRAND } from "@/lib/constants";
import Image from "next/image";
import Link from "next/link";

const FEATURED_TRACKS = [
  {
    id: "data-analyst",
    title: "Data Analyst & Business Intelligence",
    slug: "data-analyst",
    salary: "₹6.5 – ₹14 LPA",
    duration: "4 Weeks",
    tag: "High Demand",
    tools: ["SQL", "Power BI", "Excel", "Tableau", "Python"],
    hiring: ["Google", "Amazon", "IBM", "Deloitte"],
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=900&auto=format&fit=crop&q=80",
    desc: "Transform raw business data into actionable executive dashboards. Zero coding required to start.",
  },
  {
    id: "software-developer",
    title: "Full Stack Software Developer",
    slug: "software-developer",
    salary: "₹7.0 – ₹18 LPA",
    duration: "4 Weeks",
    tag: "Top Salary",
    tools: ["React JS", "Node JS", "PostgreSQL", "Tailwind", "Git"],
    hiring: ["Microsoft", "Tesla", "Infosys", "Adobe"],
    image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=900&auto=format&fit=crop&q=80",
    desc: "Build scalable web applications from interactive user interfaces to robust cloud backend APIs.",
  },
  {
    id: "business-analyst",
    title: "Agile Business Analyst (BA)",
    slug: "business-analyst",
    salary: "₹6.5 – ₹12 LPA",
    duration: "4 Weeks",
    tag: "No Coding Needed",
    tools: ["Agile & Scrum", "JIRA", "SQL Queries", "BRD Docs", "Figma"],
    hiring: ["PWC", "Bank of America", "Accenture", "EY"],
    image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=900&auto=format&fit=crop&q=80",
    desc: "Act as the communication bridge between client business goals and technical engineering teams.",
  },
  {
    id: "data-scientist",
    title: "AI & Data Science Specialist",
    slug: "data-scientist",
    salary: "₹9.0 – ₹22 LPA",
    duration: "4 Weeks",
    tag: "Trending Tech",
    tools: ["Python AI", "Machine Learning", "Pandas", "Scikit-Learn"],
    hiring: ["Samsung", "Amazon", "Optum", "Tech Mahindra"],
    image: "https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=900&auto=format&fit=crop&q=80",
    desc: "Build smart machine learning models that automate decisions and predict market outcomes.",
  },
];

export function HeroSection() {
  const [activeTrackIndex, setActiveTrackIndex] = useState(0);
  const [isAutoPlay, setIsAutoPlay] = useState(true);
  const activeTrack = FEATURED_TRACKS[activeTrackIndex];

  // Auto-switch track preview every 5.5 seconds unless user pauses/hovers
  useEffect(() => {
    if (!isAutoPlay) return;
    const timer = setInterval(() => {
      setActiveTrackIndex((prev) => (prev + 1) % FEATURED_TRACKS.length);
    }, 5500);
    return () => clearInterval(timer);
  }, [isAutoPlay]);

  return (
    <section className="relative min-h-[92vh] flex flex-col justify-between overflow-hidden bg-navy-950 pt-28 pb-16 sm:pt-36 sm:pb-20">
      {/* ─── Ambient High-Tech Glow Background ─── */}
      <div className="absolute inset-0 dot-grid-dark opacity-40 pointer-events-none" />
      <div className="absolute top-10 left-1/2 -translate-x-1/2 w-[900px] h-[480px] bg-gradient-to-b from-blue-600/20 via-cyan-500/10 to-transparent blur-[140px] pointer-events-none -z-10" />
      <div className="absolute top-1/4 -left-40 w-96 h-96 bg-blue-700/20 blur-[130px] rounded-full pointer-events-none -z-10" />
      <div className="absolute bottom-10 -right-40 w-96 h-96 bg-cyan-500/15 blur-[130px] rounded-full pointer-events-none -z-10" />
      <PixelParticles count={14} />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 w-full flex-1 flex flex-col justify-center">
        {/* ─── Top Trust Beacon Pill ─── */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex justify-center mb-6"
        >
          <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full glass border border-white/15 text-xs font-semibold text-cyan-300 shadow-lg backdrop-blur-md">
            <span className="flex h-2 w-2 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500"></span>
            </span>
            <span>Next-Gen IT Career Accelerator • 500+ Students Placed</span>
          </div>
        </motion.div>

        {/* ─── Main Hero Content Grid (2 Columns on Large Screens) ─── */}
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Authoritative Copy & Direct CTAs */}
          <div className="lg:col-span-6 text-center lg:text-left space-y-6">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-heading text-3.5xl sm:text-5xl lg:text-[3.25rem] font-extrabold text-white leading-[1.14] tracking-tight"
            >
              Master In-Demand IT Skills. <br />
              <span className="text-shimmer">Get Hired in Top Tech Companies.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-sm sm:text-base text-gray-300 max-w-xl mx-auto lg:mx-0 leading-relaxed"
            >
              Live 1-on-1 mentorship by working software engineers, practical project capstones, ATS resume optimization, and direct hiring fast-tracks across 200+ partner MNCs.
            </motion.p>

            {/* Feature Highlights Pills */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.25 }}
              className="flex flex-wrap items-center justify-center lg:justify-start gap-x-4 gap-y-2 text-xs font-semibold text-gray-300 pt-1"
            >
              <span className="flex items-center gap-1.5 text-cyan-300">
                <CheckCircle2 className="w-4 h-4 text-cyan-400" /> 4-Week Fast-Track
              </span>
              <span className="flex items-center gap-1.5 text-cyan-300">
                <CheckCircle2 className="w-4 h-4 text-cyan-400" /> 1-on-1 Mock Interviews
              </span>
              <span className="flex items-center gap-1.5 text-cyan-300">
                <CheckCircle2 className="w-4 h-4 text-cyan-400" /> 100% Free Placement Support
              </span>
            </motion.div>

            {/* Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-wrap items-center justify-center lg:justify-start gap-3 pt-2"
            >
              <GradientButton href="/training" size="lg" className="shadow-xl">
                Explore 4-Week Tracks
                <ArrowRight className="w-4 h-4" />
              </GradientButton>

              <GradientButton
                href="/contact"
                variant="outline"
                size="lg"
                className="!text-white !border-white/20 hover:!border-white/40 hover:!bg-white/10"
              >
                <PhoneCall className="w-4 h-4 text-cyan-400" />
                Book Free 1-on-1 Call
              </GradientButton>

              <a
                href={`https://wa.me/${BRAND.whatsapp.replace(/[^0-9]/g, "")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-full glass border border-emerald-500/30 text-emerald-300 hover:text-white hover:bg-emerald-600/30 text-xs sm:text-sm font-semibold transition-all shadow-sm"
              >
                <MessageCircle className="w-4 h-4 text-emerald-400" />
                WhatsApp
              </a>
            </motion.div>

            {/* Live Placement Alumni Ribbon */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.35 }}
              className="pt-3"
            >
              <div className="inline-flex flex-wrap items-center justify-center lg:justify-start gap-2 px-4 py-2 rounded-2xl glass border border-cyan-500/20 bg-blue-950/40 text-[11px] sm:text-xs text-gray-300">
                <span className="flex items-center gap-1 font-bold text-amber-400 shrink-0">
                  <Sparkles className="w-3.5 h-3.5" /> Recent Placements:
                </span>
                <span className="text-white font-medium">
                  <strong className="text-cyan-300">Manan Vakta</strong> &rarr; Microsoft <span className="text-emerald-400 font-bold">(₹8.5 LPA)</span>
                </span>
                <span className="text-gray-500 hidden sm:inline">•</span>
                <span className="text-white font-medium hidden sm:inline">
                  <strong className="text-cyan-300">Vineet Kaur</strong> &rarr; PWC <span className="text-emerald-400 font-bold">(₹8.2 LPA)</span>
                </span>
                <span className="text-gray-500 hidden md:inline">•</span>
                <span className="text-white font-medium hidden md:inline">
                  <strong className="text-cyan-300">Vamsi Reddy</strong> &rarr; Google <span className="text-emerald-400 font-bold">(₹6.5 LPA)</span>
                </span>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Interactive Career Track Showcase Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.35 }}
            className="lg:col-span-6"
            onMouseEnter={() => setIsAutoPlay(false)}
            onMouseLeave={() => setIsAutoPlay(true)}
          >
            {/* Track Selector Tabs */}
            <div className="flex items-center justify-center lg:justify-start gap-2 overflow-x-auto pb-3 scrollbar-none mb-3">
              {FEATURED_TRACKS.map((t, idx) => (
                <button
                  key={t.id}
                  onClick={() => setActiveTrackIndex(idx)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
                    activeTrackIndex === idx
                      ? "bg-blue-600 text-white shadow-lg shadow-blue-600/30 scale-105 border border-cyan-400/40"
                      : "glass border border-white/10 text-gray-300 hover:text-white hover:border-white/25"
                  }`}
                >
                  {t.title.split("&")[0].trim()}
                </button>
              ))}
            </div>

            {/* High-Impact Interactive Preview Card */}
            <div className="glass rounded-3xl p-5 sm:p-6 border border-white/15 shadow-2xl backdrop-blur-xl bg-navy-900/70 overflow-hidden relative group">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTrack.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                  className="space-y-4"
                >
                  {/* Image with Floating Badges */}
                  <div className="relative h-48 sm:h-56 w-full rounded-2xl overflow-hidden bg-gray-900 border border-white/10 shadow-lg">
                    <Image
                      src={activeTrack.image}
                      alt={activeTrack.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-700"
                      sizes="(max-width: 768px) 100vw, 50vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-navy-950/85 via-navy-950/20 to-transparent" />

                    <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-gradient-to-r from-blue-600 to-cyan-500 text-white text-[11px] font-bold shadow-md">
                      {activeTrack.tag}
                    </span>

                    <div className="absolute bottom-3 left-3 right-3 text-white flex items-center justify-between">
                      <span className="text-xs font-bold text-cyan-300 flex items-center gap-1.5 backdrop-blur-md bg-navy-950/60 px-2.5 py-1 rounded-lg border border-white/10">
                        <Clock className="w-3.5 h-3.5" /> {activeTrack.duration} Live Online
                      </span>
                      <span className="text-xs font-black text-emerald-400 backdrop-blur-md bg-navy-950/60 px-2.5 py-1 rounded-lg border border-white/10">
                        {activeTrack.salary} Package
                      </span>
                    </div>
                  </div>

                  {/* Title & Description */}
                  <div>
                    <h3 className="font-heading text-lg sm:text-xl font-bold text-white leading-snug">
                      {activeTrack.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-gray-300 mt-1 leading-relaxed">
                      {activeTrack.desc}
                    </p>
                  </div>

                  {/* Tools Taught */}
                  <div className="space-y-1.5 pt-1">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-cyan-400">
                      Core Tools & Technologies:
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {activeTrack.tools.map((tool) => (
                        <span
                          key={tool}
                          className="px-2.5 py-0.5 rounded-md bg-white/10 border border-white/10 text-white text-[11px] font-mono"
                        >
                          {tool}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Hiring Companies & Link */}
                  <div className="pt-3 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
                    <div className="text-[11px] text-gray-400">
                      <span>Top Recruiters: </span>
                      <span className="text-gray-200 font-semibold">
                        {activeTrack.hiring.join(", ")}
                      </span>
                    </div>

                    <Link
                      href={`/training/${activeTrack.slug}`}
                      className="inline-flex items-center gap-1 text-xs font-bold text-cyan-400 hover:text-cyan-300 transition-colors"
                    >
                      View Syllabus & Fees &rarr;
                    </Link>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.div>
        </div>

        {/* ─── Bottom 4-Column Live Trust Strip ─── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.45 }}
          className="mt-14 pt-8 border-t border-white/10 grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-5xl mx-auto w-full"
        >
          <div className="text-center p-3 rounded-2xl glass border border-white/5">
            <p className="text-2xl sm:text-3xl font-black text-cyan-400 font-heading">
              500+
            </p>
            <p className="text-[11px] sm:text-xs text-gray-300 font-medium mt-0.5">
              Placed Candidates
            </p>
          </div>

          <div className="text-center p-3 rounded-2xl glass border border-white/5">
            <p className="text-2xl sm:text-3xl font-black text-cyan-400 font-heading">
              95%
            </p>
            <p className="text-[11px] sm:text-xs text-gray-300 font-medium mt-0.5">
              Placement Success Rate
            </p>
          </div>

          <div className="text-center p-3 rounded-2xl glass border border-white/5">
            <p className="text-2xl sm:text-3xl font-black text-cyan-400 font-heading">
              200+
            </p>
            <p className="text-[11px] sm:text-xs text-gray-300 font-medium mt-0.5">
              Hiring Partner MNCs
            </p>
          </div>

          <div className="text-center p-3 rounded-2xl glass border border-white/5">
            <p className="text-2xl sm:text-3xl font-black text-amber-400 font-heading flex items-center justify-center gap-1">
              <Star className="w-5 h-5 fill-amber-400" /> 4.9/5
            </p>
            <p className="text-[11px] sm:text-xs text-gray-300 font-medium mt-0.5">
              Verified Student Rating
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

