"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Upload, BookOpen, Target, Trophy, ArrowRight } from "lucide-react";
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
    <section className="py-20 sm:py-28 bg-white" id="process">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          label="Simple Process"
          title="4 Easy Steps to Get Your IT Job"
          subtitle="A simple, friendly path from learning skills to receiving your company offer letter."
        />

        <div ref={ref} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {PROCESS_STEPS.map((step, i) => (
            <motion.div
              key={step.step}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="p-6 rounded-2xl bg-gray-50 border border-gray-200/80 hover:bg-white hover:border-blue-500/30 hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-4 mb-6">
                  <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-700 flex items-center justify-center font-bold">
                    {iconMap[step.icon]}
                  </div>
                  <span className="text-3xl font-heading font-black text-blue-200">
                    0{step.step}
                  </span>
                </div>

                <h3 className="text-base font-heading font-bold text-navy-900 mb-2">
                  {step.title}
                </h3>
                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                  {step.description}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-gray-200/60 text-xs font-semibold text-blue-700 flex items-center gap-1">
                <span>Step 0{step.step}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
