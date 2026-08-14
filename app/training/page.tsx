import type { Metadata } from "next";
import { PixelParticles } from "@/components/pixel-particles";
import { GradientButton } from "@/components/gradient-button";
import { TRAINING_PROGRAMS } from "@/lib/constants";
import {
  BarChart3, LineChart, Microscope, Bot, Coffee,
  Code2, Laptop, ClipboardList, ArrowRight,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Training Programs",
  description:
    "Explore our industry-leading IT training programs — Business Analyst, Data Science, Java, Python, ML Engineering, and more.",
};

const iconMap: Record<string, React.ReactNode> = {
  BarChart3: <BarChart3 className="w-8 h-8" />,
  LineChart: <LineChart className="w-8 h-8" />,
  Microscope: <Microscope className="w-8 h-8" />,
  Bot: <Bot className="w-8 h-8" />,
  Coffee: <Coffee className="w-8 h-8" />,
  Code2: <Code2 className="w-8 h-8" />,
  Laptop: <Laptop className="w-8 h-8" />,
  ClipboardList: <ClipboardList className="w-8 h-8" />,
};

const programDetails = [
  {
    duration: "8 Weeks",
    format: "Live Online",
    level: "Beginner to Intermediate",
  },
  {
    duration: "10 Weeks",
    format: "Live Online",
    level: "Beginner to Advanced",
  },
  {
    duration: "12 Weeks",
    format: "Live + Projects",
    level: "Intermediate to Advanced",
  },
  {
    duration: "14 Weeks",
    format: "Live + Projects",
    level: "Intermediate to Advanced",
  },
  {
    duration: "10 Weeks",
    format: "Live Online",
    level: "Beginner to Advanced",
  },
  {
    duration: "10 Weeks",
    format: "Live Online",
    level: "Beginner to Advanced",
  },
  {
    duration: "12 Weeks",
    format: "Live + Projects",
    level: "Beginner to Intermediate",
  },
  {
    duration: "8 Weeks",
    format: "Live Online",
    level: "All Levels",
  },
];

export default function TrainingPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-16 bg-navy-950 overflow-hidden">
        <div className="absolute inset-0 dot-grid-dark" />
        <div className="absolute bottom-0 right-0 w-[400px] h-[400px] blob blob-cyan" />
        <PixelParticles count={8} />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
            Training <span className="text-shimmer">Programs</span>
          </h1>
          <p className="text-base sm:text-lg text-gray-300 max-w-lg mx-auto">
            Industry-relevant IT training programs with expert instructors,
            live sessions, and certification support.
          </p>
        </div>
      </section>

      {/* Programs Grid */}
      <section className="py-20 bg-gray-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {TRAINING_PROGRAMS.map((program, i) => (
              <div key={program.slug} id={program.slug}
                className="group rounded-2xl overflow-hidden bg-white border border-gray-200/60 hover:shadow-xl hover:shadow-blue-700/5 transition-all duration-300">
                {/* Icon header */}
                <div className="relative h-36 bg-gradient-to-br from-navy-900 via-blue-800 to-blue-700 flex items-center justify-center overflow-hidden">
                  <div className="absolute inset-0 dot-grid-dark opacity-40" />
                  <div className="relative z-10 text-white/90 group-hover:scale-110 transition-transform duration-300">
                    {iconMap[program.icon]}
                  </div>
                </div>
                <div className="p-5">
                  <h3 className="text-lg font-heading font-semibold text-navy-900 mb-3">{program.title}</h3>
                  <div className="space-y-2 mb-4">
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
                      Duration: <strong className="text-navy-900">{programDetails[i].duration}</strong>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
                      Format: <strong className="text-navy-900">{programDetails[i].format}</strong>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
                      Level: <strong className="text-navy-900">{programDetails[i].level}</strong>
                    </div>
                  </div>
                  <GradientButton href="/contact" size="sm" className="w-full">
                    Enroll Now <ArrowRight className="w-3.5 h-3.5" />
                  </GradientButton>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-white">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-heading text-2xl sm:text-3xl font-bold text-navy-900 mb-4">
            Not Sure Which Program Is Right for You?
          </h2>
          <p className="text-gray-600 mb-8">
            Book a free career counseling session and our experts will guide
            you to the best program for your goals.
          </p>
          <GradientButton href="/contact" size="lg">Book Free Consultation</GradientButton>
        </div>
      </section>
    </>
  );
}
