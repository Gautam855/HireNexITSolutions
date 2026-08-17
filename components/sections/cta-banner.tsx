"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { ArrowRight, Briefcase, Sparkles, PhoneCall } from "lucide-react";
import { GradientButton } from "@/components/gradient-button";
import Image from "next/image";

export function CTABannerSection() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.2 });

  return (
    <section className="py-16 sm:py-24 bg-white" id="cta">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-blue-700 via-blue-600 to-cyan-600 p-8 sm:p-12 lg:p-16 text-white shadow-2xl"
        >
          <div className="relative z-10 grid lg:grid-cols-12 gap-8 items-center">
            {/* Left Content */}
            <div className="lg:col-span-8 space-y-4 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/20 backdrop-blur-md text-xs font-semibold text-white">
                <Sparkles className="w-3.5 h-3.5" />
                100% Free Registration • No Upfront Fee
              </div>

              <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight">
                Ready to Get Your First <br />
                High-Paying IT Job?
              </h2>

              <p className="text-sm sm:text-base text-blue-100 max-w-xl leading-relaxed">
                Join 500+ happy students who learned skills with our friendly mentors and got placed in top companies. Talk to our career counselor today!
              </p>

              <div className="flex flex-col sm:flex-row justify-center lg:justify-start items-center gap-3 pt-2">
                <GradientButton
                  href="/contact"
                  size="lg"
                  className="!bg-white !text-blue-900 hover:!bg-gray-100 !shadow-lg"
                >
                  <Briefcase className="w-4 h-4 text-blue-700" />
                  Join for Free Today
                </GradientButton>

                <GradientButton
                  href="/contact"
                  variant="outline"
                  size="lg"
                  className="!text-white !border-white/40 hover:!bg-white/10"
                >
                  <PhoneCall className="w-4 h-4" />
                  Talk to Career Mentor
                </GradientButton>
              </div>
            </div>

            {/* Right Image */}
            <div className="lg:col-span-4 hidden lg:flex justify-center">
              <div className="relative w-64 h-64 rounded-3xl overflow-hidden border-4 border-white/30 shadow-2xl">
                <Image
                  src="https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=600&auto=format&fit=crop&q=80"
                  alt="Friendly mentor"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
