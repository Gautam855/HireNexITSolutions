"use client";

import { useState, useEffect, useCallback } from "react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";
import useEmblaCarousel from "embla-carousel-react";
import { SectionHeading } from "@/components/section-heading";
import { TESTIMONIALS } from "@/lib/constants";
import { PixelParticles } from "@/components/pixel-particles";

export function TestimonialsSection() {
  const { ref: sectionRef, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });
  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: true,
    align: "center",
  });
  const [selectedIndex, setSelectedIndex] = useState(0);

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    const onSelect = () => setSelectedIndex(emblaApi.selectedScrollSnap());
    emblaApi.on("select", onSelect);
    onSelect();

    // Auto-play
    const interval = setInterval(() => emblaApi.scrollNext(), 5000);
    return () => {
      clearInterval(interval);
      emblaApi.off("select", onSelect);
    };
  }, [emblaApi]);

  return (
    <section
      ref={sectionRef}
      className="relative py-20 sm:py-28 bg-navy-950 overflow-hidden"
      id="testimonials"
    >
      {/* Background */}
      <div className="absolute top-0 right-0 w-[400px] h-[400px] blob blob-blue" />
      <div className="absolute bottom-0 left-0 w-[300px] h-[300px] blob blob-cyan" />
      <div className="absolute inset-0 dot-grid-dark" />
      <PixelParticles count={8} />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          label="Testimonials"
          title="What Our Clients Say"
          subtitle="Don't just take our word for it — hear from the professionals we've helped succeed."
          light
        />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          {/* Carousel */}
          <div className="relative max-w-3xl mx-auto">
            <div ref={emblaRef} className="overflow-hidden">
              <div className="flex">
                {TESTIMONIALS.map((t) => (
                  <div
                    key={t.id}
                    className="flex-[0_0_100%] min-w-0 px-4"
                  >
                    <div className="glass rounded-2xl p-8 sm:p-10">
                      <Quote className="w-8 h-8 text-cyan-400/40 mb-4" />
                      <p className="text-base sm:text-lg text-gray-200 leading-relaxed mb-6 italic">
                        &ldquo;{t.quote}&rdquo;
                      </p>
                      <div className="flex items-center gap-4">
                        {/* Avatar */}
                        <div className="flex items-center justify-center w-12 h-12 rounded-full bg-brand-gradient text-white font-heading font-bold text-sm">
                          {t.avatar}
                        </div>
                        <div className="flex-1">
                          <p className="text-sm font-semibold text-white">
                            {t.name}
                          </p>
                          <p className="text-xs text-gray-400">
                            {t.role}, {t.company}
                          </p>
                        </div>
                        {/* Rating */}
                        <div className="flex gap-0.5">
                          {Array.from({ length: t.rating }).map((_, i) => (
                            <Star
                              key={i}
                              className="w-4 h-4 fill-yellow-400 text-yellow-400"
                            />
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Nav buttons */}
            <button
              onClick={scrollPrev}
              className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-2 sm:-translate-x-6 w-10 h-10 rounded-full glass flex items-center justify-center text-white/70 hover:text-white transition-colors cursor-pointer"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={scrollNext}
              className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-2 sm:translate-x-6 w-10 h-10 rounded-full glass flex items-center justify-center text-white/70 hover:text-white transition-colors cursor-pointer"
              aria-label="Next testimonial"
            >
              <ChevronRight className="w-5 h-5" />
            </button>

            {/* Dots */}
            <div className="flex justify-center gap-2 mt-8">
              {TESTIMONIALS.map((_, i) => (
                <button
                  key={i}
                  onClick={() => emblaApi?.scrollTo(i)}
                  className={`w-2.5 h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                    i === selectedIndex
                      ? "bg-cyan-400 w-7"
                      : "bg-white/20 hover:bg-white/40"
                  }`}
                  aria-label={`Go to testimonial ${i + 1}`}
                />
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
