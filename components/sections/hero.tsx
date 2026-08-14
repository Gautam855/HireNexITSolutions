"use client";

import { motion } from "framer-motion";
import { ArrowRight, CalendarCheck, Briefcase, Phone, Mail } from "lucide-react";
import { GradientButton } from "@/components/gradient-button";
import { PixelParticles } from "@/components/pixel-particles";
import { BRAND } from "@/lib/constants";
import Image from "next/image";

const trustBadges = [
  { value: "500+", label: "Successful Placements" },
  { value: "95%", label: "Placement Rate" },
  { value: "200+", label: "Partner Companies" },
];

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-navy-950 pt-20">
      {/* Background: Dot grid */}
      <div className="absolute inset-0 dot-grid-dark" />

      {/* Background: Gradient blobs */}
      <div className="absolute top-20 right-0 w-[500px] h-[500px] blob blob-blue" />
      <div className="absolute bottom-10 left-0 w-[400px] h-[400px] blob blob-cyan" />

      {/* Pixel particles */}
      <PixelParticles count={15} />

      {/* Ribbon SVG */}
      <svg
        className="absolute top-1/2 left-0 w-full h-64 -translate-y-1/2 opacity-[0.06] pointer-events-none"
        viewBox="0 0 1440 200"
        aria-hidden="true"
      >
        <path
          d="M0,100 C360,20 720,180 1080,80 S1440,120 1440,100"
          stroke="url(#ribbon-grad)"
          strokeWidth="3"
          fill="none"
        />
        <defs>
          <linearGradient id="ribbon-grad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#0B5FFF" />
            <stop offset="100%" stopColor="#22D3EE" />
          </linearGradient>
        </defs>
      </svg>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-0">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          {/* Left: Text Content */}
          <div>
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-heading text-4xl sm:text-5xl lg:text-6xl xl:text-[4rem] font-bold leading-[1.1] tracking-tight text-white"
            >
              IT Staffing Agency.
              <br />
              <span className="text-shimmer">Hire Smarter.</span>
              <br />
              Get Hired Faster.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mt-6 text-base sm:text-lg text-gray-300 leading-relaxed max-w-lg"
            >
              Connecting verified talent with global companies across IT,
              Engineering, and Business roles. From training to placement — we&apos;ve
              got you covered.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="mt-8 flex flex-col sm:flex-row gap-4"
            >
              <GradientButton href="/contact" size="lg">
                <CalendarCheck className="w-4 h-4" />
                Book Consultation
              </GradientButton>
              <GradientButton href="/contact" variant="outline" size="lg" className="!text-white !border-white/20 hover:!border-white/40 hover:!bg-white/5">
                <Briefcase className="w-4 h-4" />
                Join Talent Pool — Free
              </GradientButton>
            </motion.div>

            {/* Trust Badges */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="mt-12 flex flex-wrap items-center gap-6 sm:gap-10"
            >
              {trustBadges.map((badge, i) => (
                <div key={i} className="flex items-center gap-2">
                  <span className="text-2xl sm:text-3xl font-heading font-bold text-brand-gradient">
                    {badge.value}
                  </span>
                  <span className="text-xs sm:text-sm text-gray-400 leading-tight max-w-[80px]">
                    {badge.label}
                  </span>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right: Contact Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, x: 40 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
            className="relative hidden lg:block"
          >
            <div className="relative">
              {/* Glow behind */}
              <div className="absolute inset-0 bg-brand-gradient rounded-3xl blur-3xl opacity-15 scale-105" />

              {/* Main card */}
              <div className="relative glass rounded-2xl p-8 space-y-6">
                <div className="text-center">
                  <div className="inline-flex items-center justify-center rounded-xl bg-white/95 shadow-sm backdrop-blur-sm px-4 py-2 mb-4">
                    <Image
                      src="/new_logo.png"
                      alt="Hire Nex IT Solutions"
                      width={180}
                      height={120}
                      className="h-14 w-auto object-contain"
                    />
                  </div>
                  <h3 className="font-heading text-xl font-semibold text-white">
                    Start Your IT Career
                  </h3>
                  <p className="text-sm text-gray-400 mt-1">
                    Get trained. Get placed. Get growing.
                  </p>
                </div>

                {/* Quick stats */}
                <div className="grid grid-cols-3 gap-3">
                  {[
                    { label: "Placements", value: "500+" },
                    { label: "Placement Rate", value: "95%" },
                    { label: "Companies", value: "200+" },
                  ].map((stat, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.6 + i * 0.1 }}
                      className="text-center p-3 rounded-xl bg-white/5 border border-white/5"
                    >
                      <p className="text-lg font-bold text-white">{stat.value}</p>
                      <p className="text-[10px] text-gray-400 uppercase tracking-wider mt-0.5">
                        {stat.label}
                      </p>
                    </motion.div>
                  ))}
                </div>

                {/* Contact info */}
                <div className="space-y-3 pt-2">
                  <a
                    href={`tel:${BRAND.phone}`}
                    className="flex items-center gap-3 p-3 rounded-xl bg-white/5 border border-white/5 hover:bg-white/10 transition-colors group"
                  >
                    <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-brand-gradient text-white shrink-0">
                      <Phone className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="text-[10px] text-gray-500 uppercase tracking-wider">Call Us</p>
                      <p className="text-sm text-white font-medium">{BRAND.phone}</p>
                    </div>
                  </a>
                  <a
                    href={`mailto:${BRAND.email}`}
                    className="flex items-center gap-3 p-3 rounded-xl bg-white/5 border border-white/5 hover:bg-white/10 transition-colors group"
                  >
                    <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-brand-gradient text-white shrink-0">
                      <Mail className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="text-[10px] text-gray-500 uppercase tracking-wider">Email Us</p>
                      <p className="text-sm text-white font-medium">{BRAND.email}</p>
                    </div>
                  </a>
                </div>
              </div>

              {/* Floating badges */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -top-4 -right-4 px-4 py-2.5 rounded-xl glass border border-white/10"
              >
                <p className="text-[10px] text-gray-400">New Placement</p>
                <p className="text-sm font-bold text-emerald-400">+3 This Week</p>
              </motion.div>

              <motion.div
                animate={{ y: [0, 8, 0] }}
                transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                className="absolute -bottom-3 -left-3 px-4 py-2.5 rounded-xl glass border border-white/10"
              >
                <p className="text-[10px] text-gray-400">Candidate Rating</p>
                <p className="text-sm font-bold text-cyan-400">⭐ 4.9/5</p>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Section divider wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="w-full h-16 sm:h-24">
          <path
            d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V120H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z"
            fill="#F5F7FA"
          />
        </svg>
      </div>
    </section>
  );
}
