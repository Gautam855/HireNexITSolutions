"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import {
  Building2,
  Rocket,
  Briefcase,
  Heart,
  Landmark,
  CloudCog,
} from "lucide-react";
import { SectionHeading } from "@/components/section-heading";
import { CAREER_DESTINATIONS } from "@/lib/constants";

const iconMap: Record<string, React.ReactNode> = {
  Building2: <Building2 className="w-6 h-6" />,
  Rocket: <Rocket className="w-6 h-6" />,
  Briefcase: <Briefcase className="w-6 h-6" />,
  Heart: <Heart className="w-6 h-6" />,
  Landmark: <Landmark className="w-6 h-6" />,
  CloudCog: <CloudCog className="w-6 h-6" />,
};

export function CareerDestinationsSection() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section className="py-20 sm:py-28 bg-white" id="career-destinations">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          label="Career Destinations"
          title="Where Will Your Career Land?"
          subtitle="Explore diverse career opportunities across top companies and industries."
        />

        <div
          ref={ref}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {CAREER_DESTINATIONS.map((dest, i) => (
            <motion.div
              key={dest.title}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="group p-6 rounded-2xl bg-gray-50 border border-gray-200/60 hover:bg-white hover:shadow-xl hover:shadow-blue-700/5 transition-all duration-300 text-center"
            >
              <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-blue-700/10 text-blue-700 mb-4 group-hover:bg-brand-gradient group-hover:text-white transition-all duration-300">
                {iconMap[dest.icon]}
              </div>
              <h3 className="text-base font-heading font-semibold text-navy-900 mb-2">
                {dest.title}
              </h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                {dest.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
