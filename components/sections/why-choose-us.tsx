"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Zap, Target, Trophy, Heart, ArrowRight, CheckCircle2 } from "lucide-react";
import { SectionHeading } from "@/components/section-heading";
import { WHY_CHOOSE_US } from "@/lib/constants";
import Image from "next/image";

const iconMap: Record<string, React.ReactNode> = {
  Zap: <Zap className="w-5 h-5 text-blue-600" />,
  Target: <Target className="w-5 h-5 text-blue-600" />,
  Trophy: <Trophy className="w-5 h-5 text-blue-600" />,
  Heart: <Heart className="w-5 h-5 text-blue-600" />,
};

export function WhyChooseUsSection() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section className="py-20 sm:py-28 bg-white" id="why-us">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column (5 Cols): Real photo + stats banner */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 relative"
          >
            <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-gray-200">
              <div className="relative h-[440px] sm:h-[480px] w-full">
                <Image
                  src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=900&auto=format&fit=crop&q=80"
                  alt="Hire Nex friendly career mentors"
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-950/80 via-navy-950/20 to-transparent" />
              </div>

              {/* Floating Stat Card */}
              <div className="absolute bottom-6 left-6 right-6 p-5 rounded-2xl bg-white/95 backdrop-blur-md shadow-xl border border-white/40">
                <div className="flex items-center justify-between gap-4 text-center">
                  <div>
                    <p className="text-2xl font-bold text-blue-700 font-heading">500+</p>
                    <p className="text-[11px] text-gray-600 font-medium">Students Placed</p>
                  </div>
                  <div className="h-8 w-px bg-gray-200" />
                  <div>
                    <p className="text-2xl font-bold text-blue-700 font-heading">95%</p>
                    <p className="text-[11px] text-gray-600 font-medium">Success Rate</p>
                  </div>
                  <div className="h-8 w-px bg-gray-200" />
                  <div>
                    <p className="text-2xl font-bold text-blue-700 font-heading">200+</p>
                    <p className="text-[11px] text-gray-600 font-medium">Hiring Companies</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column (7 Cols): Why Choose Us Benefits */}
          <div ref={ref} className="lg:col-span-7 space-y-6">
            <SectionHeading
              label="Why Choose Us"
              title="We Make Your Job Search Easy and Stress-Free"
              subtitle="Whether you are a fresh college graduate or switching careers from non-IT, we help you step-by-step with practical guidance."
              align="left"
            />

            <div className="grid sm:grid-cols-2 gap-4">
              {WHY_CHOOSE_US.map((item, i) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 15 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.4, delay: i * 0.1 }}
                  className="p-5 rounded-2xl bg-gray-50 border border-gray-200/80 hover:bg-white hover:border-blue-500/30 hover:shadow-lg transition-all duration-300 flex flex-col justify-between"
                >
                  <div className="flex items-center gap-3 mb-2.5">
                    <div className="p-2.5 rounded-xl bg-blue-50 text-blue-700">
                      {iconMap[item.icon]}
                    </div>
                    <h4 className="text-sm font-heading font-bold text-navy-900">
                      {item.title}
                    </h4>
                  </div>
                  <p className="text-xs text-gray-600 leading-relaxed">
                    {item.description}
                  </p>
                </motion.div>
              ))}
            </div>

            {/* Quick check pill */}
            <div className="pt-2 flex flex-wrap items-center gap-4 text-xs font-semibold text-gray-700">
              <span className="flex items-center gap-1.5 text-blue-700">
                <CheckCircle2 className="w-4 h-4 text-cyan-600" /> 100% Free Registration
              </span>
              <span className="flex items-center gap-1.5 text-blue-700">
                <CheckCircle2 className="w-4 h-4 text-cyan-600" /> Friendly 1-on-1 Mentors
              </span>
              <span className="flex items-center gap-1.5 text-blue-700">
                <CheckCircle2 className="w-4 h-4 text-cyan-600" /> Direct Interview Calls
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
