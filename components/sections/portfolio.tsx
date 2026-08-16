"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { SectionHeading } from "@/components/section-heading";
import { CAREER_DESTINATIONS } from "@/lib/constants";
import Image from "next/image";

export function CareerDestinationsSection() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section className="py-20 sm:py-28 bg-gray-50/70" id="career-destinations">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          label="Placement Opportunities"
          title="Where Our Students Get Hired"
          subtitle="We connect you with top companies across diverse industries so you start your IT career in the right place."
        />

        <div
          ref={ref}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {CAREER_DESTINATIONS.map((dest, i) => (
            <motion.div
              key={dest.title}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="group rounded-2xl bg-white border border-gray-200/80 overflow-hidden hover:shadow-xl hover:shadow-blue-700/8 hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between"
            >
              {/* Image Header */}
              <div className="relative h-44 w-full overflow-hidden bg-gray-100">
                <Image
                  src={dest.image}
                  alt={dest.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-950/60 via-transparent to-transparent" />
                <div className="absolute bottom-3 left-4">
                  <span className="text-sm font-bold text-white font-heading drop-shadow-sm">
                    {dest.title}
                  </span>
                </div>
              </div>

              <div className="p-5">
                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                  {dest.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
