"use client";

import { cn } from "@/lib/utils";

interface PixelParticlesProps {
  count?: number;
  className?: string;
}

export function PixelParticles({ count = 12, className }: PixelParticlesProps) {
  // Pre-generate deterministic particle positions using index-based math
  const particles = Array.from({ length: count }, (_, i) => {
    const seed = (i + 1) * 7;
    return {
      id: i,
      size: 4 + (seed % 8),
      x: (seed * 13) % 100,
      y: (seed * 17) % 100,
      delay: (i * 0.4) % 3,
      duration: 3 + (seed % 4),
      opacity: 0.15 + (seed % 40) / 100,
    };
  });

  return (
    <div
      className={cn("absolute inset-0 overflow-hidden pointer-events-none", className)}
      aria-hidden="true"
    >
      {particles.map((p) => (
        <div
          key={p.id}
          className="absolute rounded-sm bg-brand-gradient"
          style={{
            width: p.size,
            height: p.size,
            left: `${p.x}%`,
            top: `${p.y}%`,
            opacity: p.opacity,
            animation: `float-particle-slow ${p.duration}s ease-in-out ${p.delay}s infinite`,
          }}
        />
      ))}
    </div>
  );
}
