"use client";

import { useState } from "react";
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
  Zap,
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
    salary: "6.5 – 10 LPA",
    duration: "8 Weeks",
    tag: "Most In-Demand",
    tools: ["SQL", "Power BI", "Excel", "Python Basics"],
    hiring: ["Cognizant", "Deloitte", "Infosys"],
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=900&auto=format&fit=crop&q=80",
    desc: "Transform business data into actionable dashboards. Zero coding required to start.",
  },
  {
    id: "software-developer",
    title: "Full Stack Software Developer",
    slug: "software-developer",
    salary: "7.0 – 14 LPA",
    duration: "12 Weeks",
    tag: "High Salary",
    tools: ["React JS", "Node JS", "SQL", "Git & Cloud"],
    hiring: ["TCS", "HCL Tech", "Tech Mahindra"],
    image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=900&auto=format&fit=crop&q=80",
    desc: "Build modern web applications from frontend interfaces to scalable backend APIs.",
  },
  {
    id: "business-analyst",
    title: "Agile Business Analyst (BA)",
    slug: "business-analyst",
    salary: "8.0 – 12 LPA",
    duration: "10 Weeks",
    tag: "No Coding",
    tools: ["Agile & Scrum", "JIRA", "BRD Writing", "Wireframing"],
    hiring: ["Deloitte", "Capgemini", "Accenture"],
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=900&auto=format&fit=crop&q=80",
    desc: "Act as the communication bridge between client business needs and engineering teams.",
  },
  {
    id: "data-scientist",
    title: "AI & Data Science Specialist",
    slug: "data-scientist",
    salary: "9.0 – 16 LPA",
    duration: "12 Weeks",
    tag: "Trending Tech",
    tools: ["Python AI", "Machine Learning", "Pandas", "Scikit-Learn"],
    hiring: ["LTIMindtree", "Cognizant", "Startups"],
    image: "https://images.unsplash.com/photo-1507668077129-56e32842fceb?w=900&auto=format&fit=crop&q=80",
    desc: "Build intelligent machine learning models that predict business trends and automate decisions.",
  },
];

export function HeroSection() {
  const [activeTrackIndex, setActiveTrackIndex] = useState(0);
  const activeTrack = FEATURED_TRACKS[activeTrackIndex];

  return (
    <section className="relative min-h-screen flex flex-col justify-between overflow-hidden bg-navy-950 pt-28 pb-16 sm:pt-36 sm:pb-24">
      {/* ─── Ambient Glow Background ─── */}
      <div className="absolute inset-0 dot-grid-dark opacity-50 pointer-events-none" />
      <div className="absolute top-12 left-1/2 -translate-x-1/2 w-[850px] h-[450px] bg-gradient-to-b from-blue-600/20 via-cyan-400/10 to-transparent blur-[140px] pointer-events-none -z-10" />
      <div className="absolute top-1/3 -left-32 w-96 h-96 bg-blue-700/20 blur-[120px] rounded-full pointer-events-none -z-10" />
      <div className="absolute bottom-10 -right-32 w-96 h-96 bg-cyan-500/15 blur-[120px] rounded-full pointer-events-none -z-10" />
      <PixelParticles count={12} />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 text-center flex-1 flex flex-col justify-center">
        {/* ─── 1. Minimalist Header & Badge ─── */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass border border-white/15 text-xs font-semibold text-cyan-300 shadow-md mb-6 mx-auto"
        >
          <span className="flex h-2 w-2 relative">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500"></span>
          </span>
          <span>Next-Gen IT Career Accelerator • 500+ Placed Alumni</span>
        </motion.div>

        {/* ─── 2. Punchy Minimalist Typography ─── */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="font-heading text-3.5xl sm:text-5.5xl lg:text-6xl font-extrabold text-white leading-[1.12] tracking-tight max-w-4xl mx-auto mb-5"
        >
          Master High-Demand IT Skills. <br />
          <span className="text-shimmer">Get Placed in Top Tech Companies.</span>
        </motion.h1>

        {/* ─── 3. Clean Subtitle ─── */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-sm sm:text-base lg:text-lg text-gray-300 max-w-2xl mx-auto leading-relaxed mb-8"
        >
          Live 1-on-1 mentorship by working software leads, production capstone labs, and direct corporate recruitment pipelines across 200+ partner companies.
        </motion.p>

        {/* ─── 4. Action Buttons Strip ─── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-wrap items-center justify-center gap-3.5 mb-14"
        >
          <GradientButton href="/training" size="lg" className="shadow-xl">
            Explore Career Tracks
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
            WhatsApp Us
          </a>
        </motion.div>

        {/* ─── 5. Creative Minimalist Interactive Track Showcase ─── */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="max-w-4xl mx-auto w-full text-left"
        >
          {/* Track Selector Tabs */}
          <div className="flex items-center justify-center gap-2 overflow-x-auto pb-3 scrollbar-none mb-4">
            {FEATURED_TRACKS.map((t, idx) => (
              <button
                key={t.id}
                onClick={() => setActiveTrackIndex(idx)}
                className={`px-4 py-2 rounded-full text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
                  activeTrackIndex === idx
                    ? "bg-blue-700 text-white shadow-lg shadow-blue-700/30 scale-105 border border-cyan-400/40"
                    : "glass border border-white/10 text-gray-300 hover:text-white hover:border-white/25"
                }`}
              >
                {t.title.split("&")[0]}
              </button>
            ))}
          </div>

          {/* Interactive Card Frame */}
          <div className="glass rounded-3xl p-5 sm:p-7 border border-white/15 shadow-2xl backdrop-blur-xl bg-navy-900/60 overflow-hidden relative group">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTrack.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25 }}
                className="grid md:grid-cols-12 gap-6 items-center"
              >
                {/* Photo Thumbnail */}
                <div className="md:col-span-5 relative h-48 sm:h-60 w-full rounded-2xl overflow-hidden bg-gray-900 border border-white/10 shadow-md">
                  <Image
                    src={activeTrack.image}
                    alt={activeTrack.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    sizes="(max-width: 768px) 100vw, 40vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-950/80 via-transparent to-transparent" />

                  <span className="absolute top-3 left-3 px-2.5 py-0.5 rounded-full bg-blue-600 text-white text-[10px] font-bold shadow-sm">
                    {activeTrack.tag}
                  </span>

                  <div className="absolute bottom-3 left-3 right-3 text-white flex items-center justify-between">
                    <span className="text-xs font-bold text-cyan-300 flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" /> {activeTrack.duration} Live Online
                    </span>
                    <span className="text-xs font-black text-emerald-400">
                      {activeTrack.salary}
                    </span>
                  </div>
                </div>

                {/* Track Details & Actions */}
                <div className="md:col-span-7 space-y-3.5">
                  <div>
                    <h3 className="font-heading text-lg sm:text-xl font-bold text-white leading-snug">
                      {activeTrack.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-gray-300 mt-1 leading-relaxed">
                      {activeTrack.desc}
                    </p>
                  </div>

                  {/* Tools Taught */}
                  <div className="space-y-1">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-cyan-400">
                      Skills & Tools Covered:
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

                  {/* Hiring Companies & CTA */}
                  <div className="pt-3 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
                    <div className="text-[11px] text-gray-400">
                      <span>Hiring: </span>
                      <span className="text-gray-200 font-semibold">
                        {activeTrack.hiring.join(", ")}
                      </span>
                    </div>

                    <Link
                      href={`/training/${activeTrack.slug}`}
                      className="inline-flex items-center gap-1 text-xs font-bold text-cyan-400 hover:text-cyan-300 transition-colors"
                    >
                      View Full Curriculum & Syllabus &rarr;
                    </Link>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </motion.div>

        {/* ─── 6. Minimalist 4-Column Live Trust Strip ─── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-14 pt-8 border-t border-white/10 grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-4xl mx-auto"
        >
          <div className="text-center">
            <p className="text-2xl sm:text-3xl font-black text-cyan-400 font-heading">
              500+
            </p>
            <p className="text-[11px] sm:text-xs text-gray-300 font-medium mt-0.5">
              Placed Candidates
            </p>
          </div>

          <div className="text-center">
            <p className="text-2xl sm:text-3xl font-black text-cyan-400 font-heading">
              95%
            </p>
            <p className="text-[11px] sm:text-xs text-gray-300 font-medium mt-0.5">
              Offer Success Rate
            </p>
          </div>

          <div className="text-center">
            <p className="text-2xl sm:text-3xl font-black text-cyan-400 font-heading">
              200+
            </p>
            <p className="text-[11px] sm:text-xs text-gray-300 font-medium mt-0.5">
              Hiring Partner MNCs
            </p>
          </div>

          <div className="text-center">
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
