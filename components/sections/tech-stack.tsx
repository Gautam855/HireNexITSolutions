"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Shield, Award, CheckCircle, Globe, Laptop } from "lucide-react";
import { CERTIFICATIONS } from "@/lib/constants";

const certIcons = [
  <Shield className="w-5 h-5" key="0" />,
  <Award className="w-5 h-5" key="1" />,
  <CheckCircle className="w-5 h-5" key="2" />,
  <Globe className="w-5 h-5" key="3" />,
  <Laptop className="w-5 h-5" key="4" />,
];

export function CertificationsSection() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.2 });

  // Double the items for seamless infinite scroll
  const doubledCerts = [...CERTIFICATIONS, ...CERTIFICATIONS];

  return (
    <section className="py-14 sm:py-16 bg-white border-y border-gray-200/60 overflow-hidden" id="certifications">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <h2 className="font-heading text-xl sm:text-2xl font-semibold text-navy-900 mb-3">
            Trusted Credentials & Partnerships
          </h2>
          <p className="text-sm text-gray-500 mb-8 max-w-md mx-auto">
            Recognized by leading certification bodies and industry organizations.
          </p>
        </motion.div>
      </div>

      {/* Row 1 — scrolls right */}
      <div className="relative mb-3">
        <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none" />
        <div className="flex animate-marquee" style={{ width: "max-content" }}>
          {doubledCerts.map((cert, i) => (
            <div
              key={`row1-${i}`}
              className="inline-flex items-center gap-2.5 px-6 py-3.5 mx-2 rounded-xl bg-gray-50 border border-gray-200/60 text-sm font-medium text-navy-900 hover:shadow-md hover:border-blue-700/20 hover:bg-white transition-all duration-300 shrink-0"
            >
              <span className="text-blue-700">{certIcons[i % CERTIFICATIONS.length]}</span>
              {cert}
            </div>
          ))}
        </div>
      </div>

      {/* Row 2 — scrolls left (reversed) */}
      <div className="relative">
        <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none" />
        <div className="flex animate-marquee-reverse" style={{ width: "max-content" }}>
          {doubledCerts.map((cert, i) => (
            <div
              key={`row2-${i}`}
              className="inline-flex items-center gap-2.5 px-6 py-3.5 mx-2 rounded-xl bg-gray-50 border border-gray-200/60 text-sm font-medium text-navy-900 hover:shadow-md hover:border-blue-700/20 hover:bg-white transition-all duration-300 shrink-0"
            >
              <span className="text-cyan-400">{certIcons[i % CERTIFICATIONS.length]}</span>
              {cert}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
