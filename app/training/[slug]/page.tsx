import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  DETAILED_TRAINING_PROGRAMS,
  TrainingDetail,
} from "@/lib/training-data";
import { TRAINING_PROGRAMS } from "@/lib/constants";
import { GradientButton } from "@/components/gradient-button";
import {
  BarChart3,
  LineChart,
  Microscope,
  Bot,
  Coffee,
  Code2,
  Laptop,
  ClipboardList,
  CheckCircle2,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  Zap,
  Users,
  Briefcase,
  HelpCircle,
  ChevronRight,
  Clock,
  Award,
  GraduationCap,
  DollarSign,
  BookOpen,
} from "lucide-react";
import Link from "next/link";
import Image from "next/image";

interface PageProps {
  params: Promise<{ slug: string }>;
}

const iconMap: Record<string, React.ReactNode> = {
  BarChart3: <BarChart3 className="w-6 h-6 text-blue-700" />,
  LineChart: <LineChart className="w-6 h-6 text-blue-700" />,
  Microscope: <Microscope className="w-6 h-6 text-blue-700" />,
  Bot: <Bot className="w-6 h-6 text-blue-700" />,
  Coffee: <Coffee className="w-6 h-6 text-blue-700" />,
  Code2: <Code2 className="w-6 h-6 text-blue-700" />,
  Laptop: <Laptop className="w-6 h-6 text-blue-700" />,
  ClipboardList: <ClipboardList className="w-6 h-6 text-blue-700" />,
};

export async function generateStaticParams() {
  return Object.keys(DETAILED_TRAINING_PROGRAMS).map((slug) => ({
    slug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const program = DETAILED_TRAINING_PROGRAMS[slug];

  if (!program) {
    return {
      title: "Training Course Not Found",
    };
  }

  return {
    title: `${program.title} | HireNex IT Solutions`,
    description: program.heroDescription,
    openGraph: {
      title: program.title,
      description: program.heroDescription,
      url: `/training/${slug}`,
      images: [
        {
          url: program.heroImage,
          width: 1200,
          height: 630,
          alt: program.title,
        },
      ],
      type: "article",
      siteName: "HireNex IT Solutions",
    },
    twitter: {
      card: "summary_large_image",
      site: "@hirenex",
      title: program.title,
      description: program.heroDescription,
      images: [program.heroImage],
    },
    alternates: {
      canonical: `/training/${slug}`,
    },
  };
}

export default async function TrainingDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const program: TrainingDetail = DETAILED_TRAINING_PROGRAMS[slug];

  if (!program) {
    notFound();
  }

  const otherPrograms = TRAINING_PROGRAMS.filter((p) => p.slug !== slug).slice(
    0,
    3
  );

  return (
    <>
      {/* ─── Hero Section (Dark Theme) ─── */}
      <section className="relative pt-32 pb-20 sm:pt-40 sm:pb-28 bg-navy-950 overflow-hidden">
        {/* Decorative background blobs & grid */}
        <div className="absolute inset-0 dot-grid-dark opacity-60" />
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] bg-gradient-to-tr from-blue-600/20 via-cyan-400/10 to-transparent blur-[120px] pointer-events-none -z-10" />
        <div className="absolute bottom-0 right-0 w-[400px] h-[400px] blob blob-cyan opacity-20 pointer-events-none -z-10" />

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs font-medium text-gray-400 mb-8">
            <Link href="/" className="hover:text-cyan-300 transition-colors">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-gray-500" />
            <Link href="/training" className="hover:text-cyan-300 transition-colors">
              Courses
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-gray-500" />
            <span className="text-cyan-300 font-semibold truncate max-w-xs">{program.title}</span>
          </nav>

          <div className="grid lg:grid-cols-12 gap-12 items-center">
            {/* Left Column */}
            <div className="lg:col-span-7 space-y-5">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass border border-white/10 text-cyan-300 text-xs font-bold shadow-sm">
                <Sparkles className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
                {program.badge}
              </div>

              <h1 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white leading-[1.15] tracking-tight">
                {program.title}
              </h1>

              <p className="text-base sm:text-lg font-semibold text-cyan-300 leading-snug">
                {program.tagline}
              </p>

              <p className="text-sm sm:text-base text-gray-300 leading-relaxed max-w-2xl">
                {program.heroDescription}
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <GradientButton href="/contact" size="md">
                  Enroll in Next Batch
                  <ArrowRight className="w-4 h-4" />
                </GradientButton>
                <GradientButton
                  href="/contact"
                  variant="outline"
                  size="md"
                  className="!text-white !border-white/20 hover:!border-white/40 hover:!bg-white/10"
                >
                  Book Free 1-on-1 Call
                </GradientButton>
              </div>

              {/* Quick Specs */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-6 border-t border-white/10">
                <div className="p-3.5 rounded-2xl glass border border-white/10 text-center">
                  <p className="text-sm font-bold text-cyan-400 font-heading">
                    {program.duration}
                  </p>
                  <p className="text-[11px] text-gray-300 font-medium">Duration</p>
                </div>
                <div className="p-3.5 rounded-2xl glass border border-white/10 text-center">
                  <p className="text-sm font-bold text-cyan-400 font-heading">
                    Live Online
                  </p>
                  <p className="text-[11px] text-gray-300 font-medium">Format</p>
                </div>
                <div className="p-3.5 rounded-2xl glass border border-white/10 text-center">
                  <p className="text-sm font-bold text-cyan-400 font-heading">
                    Beginner
                  </p>
                  <p className="text-[11px] text-gray-300 font-medium">Level</p>
                </div>
                <div className="p-3.5 rounded-2xl glass border border-white/10 text-center">
                  <p className="text-sm font-bold text-cyan-300 font-heading">
                    {program.averageSalary.split("/")[0]}
                  </p>
                  <p className="text-[11px] text-gray-300 font-medium">Avg Salary</p>
                </div>
              </div>
            </div>

            {/* Right Column: Hero Course Image */}
            <div className="lg:col-span-5">
              <div className="relative h-80 sm:h-[400px] w-full rounded-3xl overflow-hidden shadow-2xl border-4 border-white/20 bg-gray-900 group">
                <Image
                  src={program.heroImage}
                  alt={program.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                  priority
                  sizes="(max-width: 768px) 100vw, 40vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-950/80 via-transparent to-black/20" />

                {/* Bottom Image Overlay Badge */}
                <div className="absolute bottom-4 left-4 right-4 p-4 rounded-2xl bg-white/95 backdrop-blur-md border border-white/40 shadow-lg flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-blue-100 flex items-center justify-center text-blue-700 shrink-0">
                      {iconMap[program.icon] || <Sparkles className="w-5 h-5" />}
                    </div>
                    <div>
                      <p className="text-xs font-bold text-navy-900 leading-tight">
                        Verified 2026 Curriculum
                      </p>
                      <p className="text-[11px] text-gray-500 font-medium">
                        Live instructor-led training
                      </p>
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-bold shrink-0">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 animate-ping" />
                    Enrolling
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Target Roles & Tools Bar ─── */}
      <section className="py-12 bg-white border-b border-gray-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-blue-700 block mb-2">
                Job Roles You Can Apply For:
              </span>
              <div className="flex flex-wrap gap-2">
                {program.targetRoles.map((role) => (
                  <span
                    key={role}
                    className="px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-xs font-semibold text-blue-900"
                  >
                    {role}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-blue-700 block mb-2">
                Tools & Software Taught in Class:
              </span>
              <div className="flex flex-wrap gap-2">
                {program.tools.map((tool) => (
                  <span
                    key={tool}
                    className="px-3 py-1 rounded-lg bg-gray-100 border border-gray-200 text-xs font-mono font-medium text-navy-900"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Curriculum Modules ─── */}
      <section className="py-16 sm:py-20 bg-gray-50" id="curriculum">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-wider text-blue-700">
              Step-by-Step Syllabus
            </span>
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-navy-900 mt-1">
              What You Will Learn Week-by-Week
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {program.modules.map((mod) => (
              <div
                key={mod.number}
                className="p-6 rounded-2xl bg-white border border-gray-200 shadow-sm"
              >
                <div className="flex items-center justify-between gap-4 mb-3 pb-2 border-b border-gray-100">
                  <div className="flex items-center gap-2.5">
                    <span className="w-8 h-8 rounded-lg bg-blue-700 text-white flex items-center justify-center font-bold text-xs">
                      {mod.number}
                    </span>
                    <h3 className="font-heading text-sm sm:text-base font-bold text-navy-900">
                      {mod.title}
                    </h3>
                  </div>
                  <span className="text-xs font-semibold text-blue-700 bg-blue-50 px-2 py-0.5 rounded-full">
                    {mod.duration}
                  </span>
                </div>

                <ul className="space-y-2">
                  {mod.topics.map((topic, tIdx) => (
                    <li
                      key={tIdx}
                      className="flex items-start gap-2 text-xs sm:text-sm text-gray-600 leading-relaxed"
                    >
                      <CheckCircle2 className="w-4 h-4 text-cyan-600 shrink-0 mt-0.5" />
                      <span>{topic}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Real Projects You Will Build ─── */}
      <section className="py-16 sm:py-20 bg-white border-y border-gray-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-wider text-blue-700">
              Hands-On Projects
            </span>
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-navy-900 mt-1">
              Projects You Will Build for Your Resume
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {program.capstoneProjects.map((project, idx) => (
              <div
                key={idx}
                className="p-6 sm:p-8 rounded-3xl bg-gray-50 border border-gray-200"
              >
                <span className="text-xs font-bold uppercase tracking-wider text-blue-700 block mb-1">
                  Project 0{idx + 1}
                </span>
                <h3 className="font-heading text-lg font-bold text-navy-900 mb-2">
                  {project.title}
                </h3>
                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed mb-4">
                  {project.desc}
                </p>

                <div className="flex flex-wrap gap-1.5 pt-3 border-t border-gray-200">
                  {project.tools.map((tool) => (
                    <span
                      key={tool}
                      className="px-2.5 py-0.5 rounded-md bg-white border border-gray-200 text-xs font-mono font-medium text-navy-900"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Prerequisites & Outcomes ─── */}
      <section className="py-16 bg-gray-50">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-6">
            <div className="p-6 rounded-2xl bg-white border border-gray-200">
              <h3 className="font-heading text-base font-bold text-navy-900 mb-2">
                Who Can Join This Course?
              </h3>
              <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                {program.prerequisites}
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-white border border-gray-200">
              <h3 className="font-heading text-base font-bold text-navy-900 mb-3">
                What You Will Achieve:
              </h3>
              <ul className="space-y-2">
                {program.careerOutcomes.map((outcome, oIdx) => (
                  <li key={oIdx} className="flex items-start gap-2 text-xs sm:text-sm text-gray-700">
                    <CheckCircle2 className="w-4 h-4 text-cyan-600 shrink-0 mt-0.5" />
                    <span>{outcome}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ─── FAQs ─── */}
      <section className="py-16 bg-white border-t border-gray-200">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-700 uppercase tracking-wider">
              <HelpCircle className="w-4 h-4" /> Questions?
            </span>
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-navy-900 mt-1">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="space-y-3">
            {program.faqs.map((faq, i) => (
              <div key={i} className="p-5 rounded-2xl bg-gray-50 border border-gray-200">
                <h3 className="text-sm font-heading font-bold text-navy-900 mb-1.5">
                  Q. {faq.question}
                </h3>
                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Bottom CTA ─── */}
      <section className="py-16 bg-gradient-to-r from-blue-700 to-cyan-600 text-white">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <h2 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-bold">
            Ready to Start Learning {program.title}?
          </h2>
          <p className="text-sm text-blue-100 max-w-xl mx-auto">
            Book a free career consultation with our friendly instructor to see a demo class and discuss course fees.
          </p>
          <div className="pt-2">
            <GradientButton
              href="/contact"
              size="lg"
              className="!bg-white !text-blue-900 hover:!bg-gray-100 !shadow-lg"
            >
              Enroll in Upcoming Batch
              <ArrowRight className="w-4 h-4 text-blue-700" />
            </GradientButton>
          </div>
        </div>
      </section>
    </>
  );
}
