"use client";

import { motion } from "framer-motion";
import {
  ArrowRight,
  Sparkles,
  CheckCircle2,
  Star,
  PhoneCall,
  MessageCircle,
  Users,
  Building2,
  TrendingUp,
  Award,
} from "lucide-react";
import { GradientButton } from "@/components/gradient-button";
import { BRAND } from "@/lib/constants";
import Link from "next/link";
import Image from "next/image";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-navy-950 pt-28 pb-16 sm:pt-36 sm:pb-20 lg:pt-40 lg:pb-24">
      {/* ─── Ambient Subtle Glow & Background Grid ─── */}
      <div className="absolute inset-0 dot-grid-dark opacity-30 pointer-events-none" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] sm:w-[1100px] h-[500px] bg-gradient-to-b from-blue-600/20 via-cyan-500/10 to-transparent blur-[140px] pointer-events-none -z-10" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* ─── Left Side: Headline & Direct CTAs ─── */}
          <div className="lg:col-span-7 text-center lg:text-left space-y-6">
            {/* Top Pill */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-semibold text-cyan-300 backdrop-blur-md shadow-sm"
            >
              <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
              <span>#1 IT Training & Placement Platform</span>
            </motion.div>

            {/* Main Heading */}
            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-[3.25rem] font-extrabold text-white leading-[1.15] tracking-tight"
            >
              Master In-Demand IT Skills. <br />
              <span className="text-shimmer">Get Hired in Top Tech Companies.</span>
            </motion.h1>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.15 }}
              className="text-sm sm:text-base md:text-lg text-gray-300 max-w-xl mx-auto lg:mx-0 leading-relaxed font-normal"
            >
              Live mentor-led training by senior software engineers, real capstone projects, ATS resume optimization, and direct placement support across 200+ hiring MNCs.
            </motion.p>

            {/* Trust Points */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="flex flex-wrap items-center justify-center lg:justify-start gap-x-5 gap-y-2 text-xs sm:text-sm text-gray-200"
            >
              <span className="flex items-center gap-1.5 font-medium">
                <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0" />
                Live 1-on-1 Mentorship
              </span>
              <span className="flex items-center gap-1.5 font-medium">
                <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0" />
                Real Portfolio Projects
              </span>
              <span className="flex items-center gap-1.5 font-medium">
                <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0" />
                100% Free Placement Support
              </span>
            </motion.div>

            {/* Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.25 }}
              className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 pt-2"
            >
              <GradientButton href="/training" size="lg" className="w-full sm:w-auto shadow-xl">
                Explore Programs
                <ArrowRight className="w-4 h-4" />
              </GradientButton>

              <GradientButton
                href="/contact"
                variant="outline"
                size="lg"
                className="w-full sm:w-auto !text-white !border-white/20 hover:!border-white/40 hover:!bg-white/10"
              >
                <PhoneCall className="w-4 h-4 text-cyan-400" />
                Book Free Call
              </GradientButton>

              <a
                href={`https://wa.me/${BRAND.whatsapp.replace(/[^0-9]/g, "")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 hover:text-white hover:bg-emerald-600/30 text-xs sm:text-sm font-semibold transition-all shadow-sm"
              >
                <MessageCircle className="w-4 h-4 text-emerald-400" />
                WhatsApp
              </a>
            </motion.div>

            {/* Social Proof Stars */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex items-center justify-center lg:justify-start gap-3 pt-2"
            >
              <div className="flex items-center text-amber-400">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-amber-400" />
                ))}
              </div>
              <span className="text-xs sm:text-sm text-gray-300 font-medium">
                <strong className="text-white">4.9/5 Rating</strong> by 500+ placed alumni
              </span>
            </motion.div>
          </div>

          {/* ─── Right Side: Clean Modern Visual Card ─── */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-5 w-full max-w-md mx-auto lg:max-w-none"
          >
            <div className="relative rounded-3xl p-2 bg-gradient-to-b from-white/15 to-white/5 border border-white/10 shadow-2xl backdrop-blur-xl">
              {/* Main Image Banner */}
              <div className="relative h-64 sm:h-72 w-full rounded-2xl overflow-hidden bg-navy-900">
                <Image
                  src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=900&auto=format&fit=crop&q=80"
                  alt="HireNex IT Training and Placement"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 40vw"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-950/90 via-navy-950/30 to-transparent" />

                {/* Top Badge on Image */}
                <div className="absolute top-3 left-3 px-3 py-1 rounded-full bg-blue-600/90 text-white text-xs font-bold shadow backdrop-blur-md">
                  Active Hiring Batches
                </div>

                {/* Bottom Overlay on Image */}
                <div className="absolute bottom-3 left-3 right-3 text-white">
                  <p className="text-xs font-semibold text-cyan-300">Live Mentorship • Practical Labs</p>
                  <p className="text-sm sm:text-base font-bold text-white">Data • Full Stack • Business Analysis • AI</p>
                </div>
              </div>

              {/* Quick Info Bar below image */}
              <div className="p-4 sm:p-5 space-y-3">
                <div className="flex items-center justify-between text-xs text-gray-300">
                  <span className="font-semibold text-white">Top Hiring Partners:</span>
                  <span className="text-cyan-400 font-bold">200+ Companies</span>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {["Google", "Microsoft", "Amazon", "Deloitte", "Infosys", "PWC"].map((comp) => (
                    <span
                      key={comp}
                      className="px-2.5 py-1 rounded-lg bg-white/5 border border-white/10 text-xs text-gray-200 font-medium"
                    >
                      {comp}
                    </span>
                  ))}
                </div>

                <div className="pt-2 border-t border-white/10 flex items-center justify-between">
                  <span className="text-xs text-emerald-400 font-bold flex items-center gap-1">
                    <TrendingUp className="w-3.5 h-3.5" /> ₹6.5 - ₹22 LPA Packages
                  </span>
                  <Link
                    href="/training"
                    className="text-xs font-bold text-cyan-400 hover:text-cyan-300 inline-flex items-center gap-1 transition-colors"
                  >
                    View All Courses &rarr;
                  </Link>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* ─── Simple 4-Column Stats Strip ─── */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.35 }}
          className="mt-12 sm:mt-16 pt-8 border-t border-white/10 grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-4xl mx-auto w-full text-center"
        >
          <div className="p-3.5 rounded-2xl bg-white/[0.03] border border-white/5">
            <p className="text-2xl sm:text-3xl font-black text-cyan-400 font-heading">500+</p>
            <p className="text-xs text-gray-300 font-medium mt-0.5">Students Placed</p>
          </div>

          <div className="p-3.5 rounded-2xl bg-white/[0.03] border border-white/5">
            <p className="text-2xl sm:text-3xl font-black text-cyan-400 font-heading">95%</p>
            <p className="text-xs text-gray-300 font-medium mt-0.5">Placement Rate</p>
          </div>

          <div className="p-3.5 rounded-2xl bg-white/[0.03] border border-white/5">
            <p className="text-2xl sm:text-3xl font-black text-cyan-400 font-heading">200+</p>
            <p className="text-xs text-gray-300 font-medium mt-0.5">Hiring Partners</p>
          </div>

          <div className="p-3.5 rounded-2xl bg-white/[0.03] border border-white/5">
            <p className="text-2xl sm:text-3xl font-black text-amber-400 font-heading flex items-center justify-center gap-1">
              <Star className="w-5 h-5 fill-amber-400" /> 4.9/5
            </p>
            <p className="text-xs text-gray-300 font-medium mt-0.5">Student Rating</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
