"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { ArrowRight, Briefcase } from "lucide-react";
import { GradientButton } from "@/components/gradient-button";
import { PixelParticles } from "@/components/pixel-particles";

export function CTABannerSection() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.2 });

  return (
    <section className="py-20 sm:py-24" id="cta">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-navy-950 via-navy-900 to-navy-800 px-8 sm:px-12 lg:px-20 py-16 sm:py-20 text-center"
        >
          {/* Background decorations */}
          <div className="absolute top-0 right-0 w-[300px] h-[300px] blob blob-blue" />
          <div className="absolute bottom-0 left-0 w-[250px] h-[250px] blob blob-cyan" />
          <div className="absolute inset-0 dot-grid-dark" />
          <PixelParticles count={10} />

          <svg
            className="absolute top-1/2 left-0 w-full h-32 -translate-y-1/2 opacity-[0.06] pointer-events-none"
            viewBox="0 0 1440 100"
            aria-hidden="true"
          >
            <path
              d="M0,50 C360,10 720,90 1080,40 S1440,60 1440,50"
              stroke="url(#cta-ribbon)"
              strokeWidth="2"
              fill="none"
            />
            <defs>
              <linearGradient id="cta-ribbon" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#0B5FFF" />
                <stop offset="100%" stopColor="#22D3EE" />
              </linearGradient>
            </defs>
          </svg>

          <div className="relative z-10">
            <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight mb-4">
              Ready to Launch
              <br />
              <span className="text-shimmer">Your IT Career?</span>
            </h2>
            <p className="text-base sm:text-lg text-gray-300 max-w-lg mx-auto mb-8">
              Join our talent pool for free and get connected to top companies.
              Training, preparation, and placement — all in one place.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <GradientButton href="/contact" size="lg">
                <Briefcase className="w-4 h-4" />
                Join Talent Pool — Free
              </GradientButton>
              <GradientButton href="/contact" variant="outline" size="lg" className="!text-white !border-white/20 hover:!border-white/40 hover:!bg-white/5">
                Book Consultation
                <ArrowRight className="w-4 h-4" />
              </GradientButton>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
