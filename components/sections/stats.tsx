"use client";

import { AnimatedCounter } from "@/components/animated-counter";
import { PixelParticles } from "@/components/pixel-particles";
import { STATS } from "@/lib/constants";

export function StatsSection() {
  return (
    <section className="relative py-20 sm:py-28 bg-navy-950 overflow-hidden" id="stats">
      {/* Gradient blobs */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] blob blob-blue" />
      <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] blob blob-cyan" />

      {/* Pixel particles */}
      <PixelParticles count={10} />

      {/* Dot grid */}
      <div className="absolute inset-0 dot-grid-dark" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6">
          {STATS.map((stat) => (
            <div
              key={stat.label}
              className="glass rounded-2xl p-6 sm:p-8"
            >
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
