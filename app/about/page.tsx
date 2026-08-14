import type { Metadata } from "next";
import { SectionHeading } from "@/components/section-heading";
import { GradientButton } from "@/components/gradient-button";
import { PixelParticles } from "@/components/pixel-particles";
import { BRAND, WHY_CHOOSE_US } from "@/lib/constants";
import { Zap, Target, Trophy, Heart, Crosshair, Eye } from "lucide-react";
import Image from "next/image";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Hire Nex IT Solutions — our story, mission, and the expert team behind your career success.",
};

const iconMap: Record<string, React.ReactNode> = {
  Zap: <Zap className="w-6 h-6" />,
  Target: <Target className="w-6 h-6" />,
  Trophy: <Trophy className="w-6 h-6" />,
  Heart: <Heart className="w-6 h-6" />,
};

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-16 bg-navy-950 overflow-hidden">
        <div className="absolute inset-0 dot-grid-dark" />
        <div className="absolute top-0 left-0 w-[400px] h-[400px] blob blob-blue" />
        <PixelParticles count={8} />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
            About <span className="text-shimmer">Hire Nex</span>
          </h1>
          <p className="text-base sm:text-lg text-gray-300 max-w-lg mx-auto">
            We&apos;re a passionate team of recruiters, trainers, and career strategists
            helping IT professionals land their dream roles.
          </p>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <SectionHeading label="Our Story" title="From Vision to Reality" align="left" />
              <p className="text-gray-600 leading-relaxed mb-4">
                Hire Nex IT Solutions was founded with a simple belief — every IT professional
                deserves access to the right opportunities and the right preparation.
                We started as a small recruitment team and quickly grew into a full-service
                IT staffing agency trusted by both candidates and companies.
              </p>
              <p className="text-gray-600 leading-relaxed">
                Today, we&apos;ve successfully placed over 500 professionals across Fortune 500
                companies, consulting firms, startups, and tech giants. Our end-to-end
                approach — from training and resume building to interview prep and placement —
                sets us apart from traditional staffing agencies.
              </p>
            </div>
            <div className="relative">
              <div className="absolute inset-0 bg-brand-gradient rounded-3xl blur-3xl opacity-10 scale-105" />
              <div className="relative rounded-2xl bg-gradient-to-br from-navy-900 to-navy-800 p-10 text-center">
                <div className="dot-grid-dark absolute inset-0 rounded-2xl opacity-30" />
                <div className="relative z-10 space-y-6">
                  <div className="inline-flex items-center justify-center rounded-xl bg-white/95 shadow-sm backdrop-blur-sm px-4 py-2">
                    <Image src="/new_logo.png" alt="Hire Nex IT Solutions" width={180} height={120} className="h-16 w-auto object-contain" />
                  </div>
                  <p className="text-2xl font-heading font-bold text-white">{BRAND.tagline}</p>
                  <p className="text-gray-400 text-sm max-w-xs mx-auto">
                    Your trusted IT staffing partner for career growth
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-gray-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white rounded-2xl border border-gray-200/60 p-8">
              <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-brand-gradient text-white mb-5">
                <Crosshair className="w-6 h-6" />
              </div>
              <h3 className="font-heading text-xl font-semibold text-navy-900 mb-3">Our Mission</h3>
              <p className="text-gray-600 leading-relaxed">
                To bridge the gap between talented IT professionals and the companies that need them.
                We provide comprehensive training, preparation, and placement services that empower
                candidates and deliver results for employers.
              </p>
            </div>
            <div className="bg-white rounded-2xl border border-gray-200/60 p-8">
              <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-brand-gradient text-white mb-5">
                <Eye className="w-6 h-6" />
              </div>
              <h3 className="font-heading text-xl font-semibold text-navy-900 mb-3">Our Vision</h3>
              <p className="text-gray-600 leading-relaxed">
                To become the most trusted IT staffing partner worldwide — known for quality placements,
                candidate development, and building long-term relationships between talent and employers.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading label="Our Values" title="What Sets Us Apart" />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {WHY_CHOOSE_US.map((item) => (
              <div key={item.title} className="text-center p-6 rounded-2xl bg-gray-50 border border-gray-200/60">
                <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-blue-700/10 text-blue-700 mb-4">
                  {iconMap[item.icon]}
                </div>
                <h3 className="text-base font-heading font-semibold text-navy-900 mb-2">{item.title}</h3>
                <p className="text-sm text-gray-600 leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-gray-50">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-heading text-2xl sm:text-3xl font-bold text-navy-900 mb-4">
            Ready to Start Your Journey?
          </h2>
          <p className="text-gray-600 mb-8">
            Join our talent pool and let us help you land your dream IT role.
          </p>
          <GradientButton href="/contact" size="lg">Get in Touch</GradientButton>
        </div>
      </section>
    </>
  );
}
