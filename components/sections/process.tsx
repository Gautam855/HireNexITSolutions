"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Upload, BookOpen, Target, Trophy } from "lucide-react";
import { SectionHeading } from "@/components/section-heading";
import { PROCESS_STEPS } from "@/lib/constants";

const iconMap: Record<string, React.ReactNode> = {
  Upload: <Upload className="w-5 h-5" />,
  BookOpen: <BookOpen className="w-5 h-5" />,
  Target: <Target className="w-5 h-5" />,
  Trophy: <Trophy className="w-5 h-5" />,
};

export function ProcessSection() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section className="py-20 sm:py-28 bg-gray-50" id="process">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          label="How It Works"
          title="Your Journey to a Great Career"
          subtitle="A simple 4-step process to go from where you are to where you want to be."
        />

        <div ref={ref} className="relative">
          {/* Connecting gradient line — desktop only */}
          <div className="hidden lg:block absolute top-[3.25rem] left-[12%] right-[12%] h-0.5 bg-gradient-to-r from-blue-700 via-blue-500 to-cyan-400 opacity-20" />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6">
            {PROCESS_STEPS.map((step, i) => (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: i * 0.15 }}
                className="relative flex flex-col items-center text-center"
              >
                {/* Step number circle */}
                <div className="relative z-10 flex items-center justify-center w-[4.25rem] h-[4.25rem] rounded-full bg-brand-gradient text-white shadow-lg shadow-blue-700/20 mb-5">
                  <div className="flex items-center justify-center w-[3.5rem] h-[3.5rem] rounded-full bg-white/10">
                    {iconMap[step.icon]}
                  </div>
                  <span className="absolute -top-1 -right-1 flex items-center justify-center w-6 h-6 rounded-full bg-white text-blue-700 text-xs font-bold shadow-sm border border-gray-200/60">
                    {step.step}
                  </span>
                </div>

                <h3 className="text-lg font-heading font-semibold text-navy-900 mb-2">
                  {step.title}
                </h3>
                <p className="text-sm text-gray-600 leading-relaxed max-w-[240px]">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
