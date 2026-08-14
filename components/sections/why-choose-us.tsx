"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Zap, Target, Trophy, Heart } from "lucide-react";
import { SectionHeading } from "@/components/section-heading";
import { WHY_CHOOSE_US } from "@/lib/constants";
import Image from "next/image";

const iconMap: Record<string, React.ReactNode> = {
  Zap: <Zap className="w-6 h-6" />,
  Target: <Target className="w-6 h-6" />,
  Trophy: <Trophy className="w-6 h-6" />,
  Heart: <Heart className="w-6 h-6" />,
};

export function WhyChooseUsSection() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section className="py-20 sm:py-28 bg-white" id="why-us">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left: Image / Brand card */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="absolute inset-0 bg-brand-gradient rounded-3xl blur-3xl opacity-10 scale-105" />
            <div className="relative rounded-2xl bg-gradient-to-br from-navy-900 to-navy-800 p-10 overflow-hidden">
              <div className="dot-grid-dark absolute inset-0 rounded-2xl opacity-30" />
              <div className="relative z-10 text-center space-y-6">
                <div className="inline-flex items-center justify-center rounded-xl bg-white/95 shadow-sm backdrop-blur-sm px-4 py-2">
                  <Image src="/new_logo.png" alt="Hire Nex IT Solutions" width={180} height={120} className="h-16 w-auto object-contain" />
                </div>
                <h3 className="font-heading text-2xl font-bold text-white">
                  Why Choose Hire Nex?
                </h3>
                <p className="text-gray-400 text-sm max-w-sm mx-auto leading-relaxed">
                  We specialize in connecting top IT talent with leading
                  companies. Our comprehensive approach ensures the perfect
                  match for both candidates and employers.
                </p>
                <div className="grid grid-cols-2 gap-3 max-w-xs mx-auto">
                  <div className="p-3 rounded-xl bg-white/5 border border-white/5 text-center">
                    <p className="text-xl font-bold text-white">500+</p>
                    <p className="text-[10px] text-gray-400 uppercase tracking-wider">Placements</p>
                  </div>
                  <div className="p-3 rounded-xl bg-white/5 border border-white/5 text-center">
                    <p className="text-xl font-bold text-white">95%</p>
                    <p className="text-[10px] text-gray-400 uppercase tracking-wider">Success Rate</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right: Benefits grid */}
          <div ref={ref}>
            <SectionHeading
              label="Why Hire Nex"
              title="Your Career Partner"
              align="left"
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {WHY_CHOOSE_US.map((item, i) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="group flex items-start gap-4 p-5 rounded-2xl bg-gray-50 border border-gray-200/60 hover:bg-white hover:shadow-lg hover:shadow-blue-700/5 transition-all duration-300"
                >
                  <div className="flex items-center justify-center w-11 h-11 rounded-xl bg-blue-700/10 text-blue-700 group-hover:bg-brand-gradient group-hover:text-white transition-all duration-300 shrink-0">
                    {iconMap[item.icon]}
                  </div>
                  <div>
                    <h4 className="text-sm font-heading font-semibold text-navy-900 mb-1">
                      {item.title}
                    </h4>
                    <p className="text-xs text-gray-600 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
