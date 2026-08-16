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
  ArrowRight,
} from "lucide-react";
import { SectionHeading } from "@/components/section-heading";
import { SERVICES } from "@/lib/constants";
import Link from "next/link";
import Image from "next/image";

const iconMap: Record<string, React.ReactNode> = {
  GraduationCap: <GraduationCap className="w-5 h-5 text-blue-600" />,
  FileText: <FileText className="w-5 h-5 text-blue-600" />,
  UserCheck: <UserCheck className="w-5 h-5 text-blue-600" />,
  Terminal: <Terminal className="w-5 h-5 text-blue-600" />,
  Headphones: <Headphones className="w-5 h-5 text-blue-600" />,
  Linkedin: <Link2 className="w-5 h-5 text-blue-600" />,
  Compass: <Compass className="w-5 h-5 text-blue-600" />,
  Megaphone: <Megaphone className="w-5 h-5 text-blue-600" />,
};

export function ServicesSection() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.05 });

  return (
    <section className="py-20 sm:py-24 bg-gray-50/70" id="services">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          label="Our Services"
          title="Everything You Need to Get Hired in IT"
          subtitle="Simple, step-by-step help for freshers and professionals — from learning skills to cracking interviews."
        />

        <div
          ref={ref}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
        >
          {SERVICES.map((service, i) => (
            <motion.div
              key={service.slug}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: i * 0.06 }}
              className={`group rounded-2xl bg-white border overflow-hidden transition-all duration-300 hover:shadow-xl hover:shadow-blue-700/8 hover:-translate-y-1 flex flex-col justify-between ${
                service.popular
                  ? "border-blue-600/40 shadow-md ring-1 ring-blue-600/10"
                  : "border-gray-200/80"
              }`}
            >
              <div>
                {/* Image Header with Badge */}
                <div className="relative h-44 w-full overflow-hidden bg-gray-100">
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-950/60 via-transparent to-transparent" />

                  {/* Icon Pill */}
                  <div className="absolute bottom-3 left-3 flex items-center gap-2 p-2 rounded-xl bg-white/95 backdrop-blur-md shadow-md text-blue-700">
                    {iconMap[service.icon]}
                    <span className="text-xs font-bold text-navy-900 font-heading">
                      {service.title}
                    </span>
                  </div>

                  {/* Popular tag */}
                  {service.popular && (
                    <div className="absolute top-3 right-3">
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-brand-gradient text-white text-[10px] font-bold shadow-md">
                        <Sparkles className="w-3 h-3" />
                        Most Popular
                      </span>
                    </div>
                  )}
                </div>

                <div className="p-5">
                  <p className="text-xs text-gray-600 leading-relaxed mb-4">
                    {service.description}
                  </p>

                  {/* Features list */}
                  <ul className="space-y-1.5 mb-5 border-t border-gray-100 pt-3">
                    {service.features.map((f) => (
                      <li key={f} className="flex items-center gap-2 text-xs text-gray-700">
                        <Check className="w-3.5 h-3.5 text-cyan-600 shrink-0" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="p-5 pt-0">
                <Link
                  href={`/services/${service.slug}`}
                  className="w-full inline-flex items-center justify-center gap-1.5 py-2.5 px-4 rounded-xl text-xs font-semibold bg-blue-50 text-blue-700 hover:bg-brand-gradient hover:text-white transition-all group/btn"
                >
                  <span>Learn More Details</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover/btn:translate-x-1 transition-transform" />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
