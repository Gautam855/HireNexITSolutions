"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import {
  BarChart3,
  LineChart,
  Microscope,
  Bot,
  Coffee,
  Code2,
  Laptop,
  ClipboardList,
  ArrowRight,
} from "lucide-react";
import { SectionHeading } from "@/components/section-heading";
import { GradientButton } from "@/components/gradient-button";
import { TRAINING_PROGRAMS } from "@/lib/constants";
import { PixelParticles } from "@/components/pixel-particles";

const iconMap: Record<string, React.ReactNode> = {
  BarChart3: <BarChart3 className="w-6 h-6" />,
  LineChart: <LineChart className="w-6 h-6" />,
  Microscope: <Microscope className="w-6 h-6" />,
  Bot: <Bot className="w-6 h-6" />,
  Coffee: <Coffee className="w-6 h-6" />,
  Code2: <Code2 className="w-6 h-6" />,
  Laptop: <Laptop className="w-6 h-6" />,
  ClipboardList: <ClipboardList className="w-6 h-6" />,
};

export function TrainingSection() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section className="relative py-20 sm:py-28 bg-navy-950 overflow-hidden" id="training">
      {/* Background */}
      <div className="absolute top-0 right-0 w-[400px] h-[400px] blob blob-blue" />
      <div className="absolute bottom-0 left-0 w-[300px] h-[300px] blob blob-cyan" />
      <div className="absolute inset-0 dot-grid-dark" />
      <PixelParticles count={8} />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          label="Training & Placement"
          title="Training & Placing Job Positions"
          subtitle="With extensive experience in the job market, we've perfected the art of placing job seekers into the most suitable positions and top-notch organizations."
          light
        />

        <div className="mb-8">
          <h3 className="text-center text-sm font-semibold uppercase tracking-[0.15em] text-cyan-400 mb-8">
            Our Training Focuses on Roles
          </h3>
        </div>

        <div
          ref={ref}
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4"
        >
          {TRAINING_PROGRAMS.map((program, i) => (
            <motion.a
              key={program.slug}
              href={`/training#${program.slug}`}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.4, delay: i * 0.06 }}
              className="group glass rounded-2xl p-5 text-center hover:bg-white/10 transition-all duration-300 cursor-pointer"
            >
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-brand-gradient text-white mb-3 shadow-md shadow-blue-700/20 group-hover:shadow-lg group-hover:scale-110 transition-all duration-300">
                {iconMap[program.icon]}
              </div>
              <h4 className="text-sm font-heading font-semibold text-white group-hover:text-cyan-300 transition-colors">
                {program.title}
              </h4>
            </motion.a>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="mt-10 text-center"
        >
          <GradientButton href="/training" size="lg">
            View All Programs
            <ArrowRight className="w-4 h-4" />
          </GradientButton>
        </motion.div>
      </div>
    </section>
  );
}
