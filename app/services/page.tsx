import type { Metadata } from "next";
import { SectionHeading } from "@/components/section-heading";
import { GradientButton } from "@/components/gradient-button";
import { PixelParticles } from "@/components/pixel-particles";
import { SERVICES, PROCESS_STEPS } from "@/lib/constants";
import {
  GraduationCap, FileText, UserCheck, Terminal, Headphones,
  Link2, Compass, Megaphone, Upload, BookOpen, Target, Trophy,
  ArrowRight, Check,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Comprehensive IT staffing services — online training, resume building, interview support, coding test support, job support, career counseling, and more.",
};

const serviceIcons: Record<string, React.ReactNode> = {
  GraduationCap: <GraduationCap className="w-7 h-7" />,
  FileText: <FileText className="w-7 h-7" />,
  UserCheck: <UserCheck className="w-7 h-7" />,
  Terminal: <Terminal className="w-7 h-7" />,
  Headphones: <Headphones className="w-7 h-7" />,
  Linkedin: <Link2 className="w-7 h-7" />,
  Compass: <Compass className="w-7 h-7" />,
  Megaphone: <Megaphone className="w-7 h-7" />,
};

const processIcons: Record<string, React.ReactNode> = {
  Upload: <Upload className="w-5 h-5" />,
  BookOpen: <BookOpen className="w-5 h-5" />,
  Target: <Target className="w-5 h-5" />,
  Trophy: <Trophy className="w-5 h-5" />,
};

export default function ServicesPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-16 bg-navy-950 overflow-hidden">
        <div className="absolute inset-0 dot-grid-dark" />
        <div className="absolute top-0 right-0 w-[400px] h-[400px] blob blob-blue" />
        <PixelParticles count={8} />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
            Our <span className="text-shimmer">Services</span>
          </h1>
          <p className="text-base sm:text-lg text-gray-300 max-w-lg mx-auto">
            From training to placement — end-to-end support for your IT career journey.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8">
            {SERVICES.map((service) => (
              <div key={service.slug} id={service.slug}
                className="group grid md:grid-cols-[auto_1fr] gap-6 p-8 rounded-2xl bg-gray-50 border border-gray-200/60 hover:bg-white hover:shadow-xl hover:shadow-blue-700/5 transition-all duration-300">
                <div className="flex items-start justify-center">
                  <div className="flex items-center justify-center w-16 h-16 rounded-2xl bg-brand-gradient text-white shadow-lg shadow-blue-700/20">
                    {serviceIcons[service.icon]}
                  </div>
                </div>
                <div>
                  <h2 className="text-xl font-heading font-semibold text-navy-900 mb-2">{service.title}</h2>
                  <p className="text-gray-600 leading-relaxed mb-4">{service.description}</p>
                  <ul className="grid sm:grid-cols-2 gap-2 mb-5">
                    {service.features.map((f) => (
                      <li key={f} className="flex items-center gap-2 text-sm text-gray-600">
                        <Check className="w-4 h-4 text-cyan-400 shrink-0" />
                        {f}
                      </li>
                    ))}
                  </ul>
                  <GradientButton href="/contact" variant="outline" size="sm">
                    Get Started <ArrowRight className="w-3.5 h-3.5" />
                  </GradientButton>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-20 bg-gray-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading label="How It Works" title="Your Journey With Us" />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {PROCESS_STEPS.map((step) => (
              <div key={step.step} className="text-center p-6 rounded-2xl bg-white border border-gray-200/60">
                <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-brand-gradient text-white mb-4 shadow-md">
                  {processIcons[step.icon]}
                </div>
                <h3 className="text-base font-heading font-semibold text-navy-900 mb-2">
                  {step.step}. {step.title}
                </h3>
                <p className="text-sm text-gray-600 leading-relaxed">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-white">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-heading text-2xl sm:text-3xl font-bold text-navy-900 mb-4">
            Ready to Get Started?
          </h2>
          <p className="text-gray-600 mb-8">
            Contact us today and take the first step towards your dream IT career.
          </p>
          <GradientButton href="/contact" size="lg">Book a Consultation</GradientButton>
        </div>
      </section>
    </>
  );
}
