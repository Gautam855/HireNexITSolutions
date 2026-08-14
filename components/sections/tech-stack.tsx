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

  return (
    <section className="py-14 sm:py-16 bg-white border-y border-gray-200/60" id="certifications">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <h2 className="font-heading text-xl sm:text-2xl font-semibold text-navy-900 mb-8">
            Certifications & Memberships
          </h2>
          <div className="flex flex-wrap justify-center gap-4">
            {CERTIFICATIONS.map((cert, i) => (
              <motion.div
                key={cert}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={inView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                className="inline-flex items-center gap-2.5 px-5 py-3 rounded-xl bg-gray-50 border border-gray-200/60 text-sm font-medium text-navy-900 hover:shadow-md hover:border-blue-700/20 transition-all duration-300"
              >
                <span className="text-blue-700">{certIcons[i]}</span>
                {cert}
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
