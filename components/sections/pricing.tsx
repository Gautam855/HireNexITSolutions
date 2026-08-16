"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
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
  Sparkles,
  Clock,
  Briefcase,
  CheckCircle2,
  GraduationCap,
  Users,
  Compass,
} from "lucide-react";
import { SectionHeading } from "@/components/section-heading";
import { GradientButton } from "@/components/gradient-button";
import { TRAINING_PROGRAMS } from "@/lib/constants";
import Link from "next/link";
import Image from "next/image";

const CATEGORIES = [
  "All Courses",
  "Data & AI",
  "Software & Cloud",
  "Management & Analysis",
] as const;

const PROGRAM_PILLARS = [
  {
    icon: <GraduationCap className="w-5 h-5 text-blue-700" />,
    title: "Live Online Classes",
    desc: "Learn live with friendly mentors who answer all your doubts.",
  },
  {
    icon: <Briefcase className="w-5 h-5 text-blue-700" />,
    title: "Practical Projects",
    desc: "Build real projects you can show proudly on your resume.",
  },
  {
    icon: <Users className="w-5 h-5 text-blue-700" />,
    title: "Interview Practice",
    desc: "1-on-1 mock calls to make you confident for real company interviews.",
  },
  {
    icon: <CheckCircle2 className="w-5 h-5 text-blue-700" />,
    title: "Direct Placement Support",
    desc: "Direct interview calls from our 200+ partner companies.",
  },
];

export function TrainingSection() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });
  const [selectedCategory, setSelectedCategory] = useState<string>("All Courses");

  const filteredPrograms =
    selectedCategory === "All Courses"
      ? TRAINING_PROGRAMS
      : TRAINING_PROGRAMS.filter((p) => p.category === selectedCategory);

  return (
    <section className="py-20 sm:py-28 bg-gray-50/70" id="training">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          label="Training Programs"
          title="Learn High-Demand IT Skills from Scratch"
          subtitle="Simple, live interactive courses designed for freshers, students, and professionals to get placed in top companies."
        />

        {/* 4 Pillars */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
          {PROGRAM_PILLARS.map((pillar, idx) => (
            <div
              key={idx}
              className="bg-white rounded-2xl p-5 border border-gray-200 shadow-sm flex items-start gap-3.5"
            >
              <div className="p-2.5 rounded-xl bg-blue-50 text-blue-700 shrink-0">
                {pillar.icon}
              </div>
              <div>
                <h4 className="text-sm font-bold text-navy-900 font-heading mb-1">
                  {pillar.title}
                </h4>
                <p className="text-xs text-gray-600 leading-relaxed">
                  {pillar.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
          {CATEGORIES.map((cat) => {
            const isActive = selectedCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-full text-xs font-semibold tracking-wide transition-all cursor-pointer ${
                  isActive
                    ? "bg-blue-700 text-white shadow-md"
                    : "bg-white text-gray-700 border border-gray-200 hover:bg-gray-100"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Programs Grid with Unsplash Course Images */}
        <div ref={ref} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredPrograms.map((program, i) => (
              <motion.div
                key={program.slug}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                className="group rounded-2xl bg-white border border-gray-200/80 overflow-hidden shadow-sm hover:shadow-xl hover:border-blue-500/40 hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  {/* Image Header */}
                  <div className="relative h-40 w-full overflow-hidden bg-gray-100">
                    <Image
                      src={program.image}
                      alt={program.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-navy-950/70 via-transparent to-transparent" />

                    {program.tag && (
                      <div className="absolute top-3 right-3">
                        <span className="px-2.5 py-0.5 rounded-full bg-white/95 backdrop-blur-md text-[10px] font-bold text-blue-700 shadow-sm">
                          {program.tag}
                        </span>
                      </div>
                    )}

                    <div className="absolute bottom-3 left-3 flex items-center gap-1.5 text-xs text-white font-medium drop-shadow-sm">
                      <Clock className="w-3.5 h-3.5 text-cyan-300" />
                      <span>{program.duration || "8-12 Weeks"} Live</span>
                    </div>
                  </div>

                  <div className="p-5 space-y-3">
                    <div>
                      <span className="text-[10px] font-semibold text-blue-700 uppercase tracking-wider block mb-1">
                        {program.category}
                      </span>
                      <h3 className="text-base font-heading font-bold text-navy-900 group-hover:text-blue-700 transition-colors">
                        {program.title}
                      </h3>
                      <p className="text-xs text-gray-600 mt-1.5 line-clamp-2 leading-relaxed">
                        {program.description}
                      </p>
                    </div>

                    {/* Skill chips */}
                    {program.skills && (
                      <div className="flex flex-wrap gap-1 pt-2 border-t border-gray-100">
                        {program.skills.slice(0, 3).map((skill) => (
                          <span
                            key={skill}
                            className="px-2 py-0.5 rounded bg-gray-50 border border-gray-200 text-[11px] text-gray-700"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                <div className="p-5 pt-0">
                  <Link
                    href={`/training/${program.slug}`}
                    className="w-full inline-flex items-center justify-center gap-1.5 py-2.5 px-4 rounded-xl text-xs font-semibold bg-blue-50 text-blue-700 hover:bg-blue-700 hover:text-white transition-all group/btn"
                  >
                    <span>View Syllabus & Details</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover/btn:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Bottom Banner */}
        <div className="mt-14 p-6 sm:p-8 rounded-3xl bg-white border border-gray-200 shadow-md flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-center md:text-left">
            <h4 className="text-lg font-heading font-bold text-navy-900 mb-1 flex items-center justify-center md:justify-start gap-2">
              <Compass className="w-5 h-5 text-blue-700" />
              Not sure which course is right for your background?
            </h4>
            <p className="text-xs sm:text-sm text-gray-600">
              Talk to our friendly career advisor for free. We will help you choose the best course.
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-3 shrink-0">
            <GradientButton href="/training" size="md">
              View All Courses
              <ArrowRight className="w-4 h-4" />
            </GradientButton>
            <GradientButton
              href="/contact"
              variant="outline"
              size="md"
              className="!text-navy-900 !border-gray-300 hover:!border-blue-700"
            >
              Get Free Counseling
            </GradientButton>
          </div>
        </div>
      </div>
    </section>
  );
}
