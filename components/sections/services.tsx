"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import {
  GraduationCap,
  FileText,
  UserCheck,
  Terminal,
  Headphones,
  Link2,
  Compass,
  Megaphone,
  Check,
  Sparkles,
} from "lucide-react";
import { SectionHeading } from "@/components/section-heading";
import { SERVICES } from "@/lib/constants";
import Link from "next/link";

const iconMap: Record<string, React.ReactNode> = {
  GraduationCap: <GraduationCap className="w-6 h-6" />,
  FileText: <FileText className="w-6 h-6" />,
  UserCheck: <UserCheck className="w-6 h-6" />,
  Terminal: <Terminal className="w-6 h-6" />,
  Headphones: <Headphones className="w-6 h-6" />,
  Linkedin: <Link2 className="w-6 h-6" />,
  Compass: <Compass className="w-6 h-6" />,
  Megaphone: <Megaphone className="w-6 h-6" />,
};

export function ServicesSection() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.05 });

  return (
    <section className="py-20 sm:py-28 bg-gray-50" id="services">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          label="Our Services"
          title="Comprehensive IT Staffing Services"
          subtitle="From training to placement, we provide end-to-end support for your IT career journey."
        />

        <div
          ref={ref}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
        >
          {SERVICES.map((service, i) => (
            <motion.div
              key={service.slug}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className={`group relative p-6 rounded-2xl bg-white border transition-all duration-300 gradient-border hover:shadow-xl hover:shadow-blue-700/5 ${
                service.popular
                  ? "border-blue-700/30 shadow-lg shadow-blue-700/5"
                  : "border-gray-200/60"
              }`}
            >
              {/* Popular badge */}
              {service.popular && (
                <div className="absolute -top-3 right-4">
                  <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-brand-gradient text-white text-[10px] font-semibold shadow-md shadow-blue-700/20">
                    <Sparkles className="w-3 h-3" />
                    Most Popular
                  </span>
                </div>
              )}

              {/* Icon */}
              <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-brand-gradient text-white mb-4 shadow-md shadow-blue-700/20 group-hover:shadow-lg group-hover:shadow-blue-700/25 transition-shadow">
                {iconMap[service.icon]}
              </div>

              <h3 className="text-base font-heading font-semibold text-navy-900 mb-2">
                {service.title}
              </h3>
              <p className="text-sm text-gray-600 leading-relaxed mb-4">
                {service.description}
              </p>

              {/* Features */}
              <ul className="space-y-1.5 mb-4">
                {service.features.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-xs text-gray-500">
                    <Check className="w-3 h-3 text-cyan-400 shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>

              <Link
                href={`/services#${service.slug}`}
                className="inline-flex items-center text-sm font-medium text-blue-700 hover:text-blue-600 transition-colors"
              >
                Learn More →
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
