"use client";

import { AnimatedCounter } from "@/components/animated-counter";
import { STATS } from "@/lib/constants";
import { FolderCheck, Building, TrendingUp, GraduationCap } from "lucide-react";

const iconMap: Record<string, React.ReactNode> = {
  FolderCheck: <FolderCheck className="w-5 h-5 text-blue-700" />,
  Building: <Building className="w-5 h-5 text-blue-700" />,
  TrendingUp: <TrendingUp className="w-5 h-5 text-blue-700" />,
  GraduationCap: <GraduationCap className="w-5 h-5 text-blue-700" />,
};

export function StatsSection() {
  return (
    <section className="py-14 bg-gradient-to-r from-blue-700 via-blue-600 to-cyan-600 text-white" id="stats">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {STATS.map((stat) => (
            <div
              key={stat.label}
              className="p-5 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 hover:bg-white/15 transition-all"
            >
              <div className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-white text-blue-700 mb-3 shadow-md">
                {iconMap[stat.icon]}
              </div>
              <AnimatedCounter
                value={stat.value}
                suffix={stat.suffix}
                label={stat.label}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
