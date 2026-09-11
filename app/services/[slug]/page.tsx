import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DETAILED_SERVICES, ServiceDetail } from "@/lib/services-data";
import { SERVICES, BRAND } from "@/lib/constants";
import { GradientButton } from "@/components/gradient-button";
import {
  GraduationCap,
  FileText,
  UserCheck,
  Terminal,
  Headphones,
  Link2,
  Compass,
  Megaphone,
  CheckCircle2,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  Zap,
  Users,
  Briefcase,
  HelpCircle,
  ChevronRight,
  Award,
  BookOpen,
  FileCheck,
  ClipboardList,
  MessageSquare,
  TrendingUp,
  Laptop,
  Star,
  Check,
  X,
  PhoneCall,
  MessageCircle,
  Clock,
  Calendar,
} from "lucide-react";
import Link from "next/link";
import Image from "next/image";

interface PageProps {
  params: Promise<{ slug: string }>;
}

const iconMap: Record<string, React.ReactNode> = {
  GraduationCap: <GraduationCap className="w-5 h-5 text-blue-700" />,
  FileText: <FileText className="w-5 h-5 text-blue-700" />,
  UserCheck: <UserCheck className="w-5 h-5 text-blue-700" />,
  Terminal: <Terminal className="w-5 h-5 text-blue-700" />,
  Headphones: <Headphones className="w-5 h-5 text-blue-700" />,
  Linkedin: <Link2 className="w-5 h-5 text-blue-700" />,
  Compass: <Compass className="w-5 h-5 text-blue-700" />,
  Megaphone: <Megaphone className="w-5 h-5 text-blue-700" />,
  ShieldCheck: <ShieldCheck className="w-5 h-5 text-blue-700" />,
  BookOpen: <BookOpen className="w-5 h-5 text-blue-700" />,
  Laptop: <Laptop className="w-5 h-5 text-blue-700" />,
  ClipboardList: <ClipboardList className="w-5 h-5 text-blue-700" />,
  MessageSquare: <MessageSquare className="w-5 h-5 text-blue-700" />,
  TrendingUp: <TrendingUp className="w-5 h-5 text-blue-700" />,
  Sparkles: <Sparkles className="w-5 h-5 text-blue-700" />,
  Users: <Users className="w-5 h-5 text-blue-700" />,
  FileCheck: <FileCheck className="w-5 h-5 text-blue-700" />,
  Zap: <Zap className="w-5 h-5 text-blue-700" />,
  Briefcase: <Briefcase className="w-5 h-5 text-blue-700" />,
};

export async function generateStaticParams() {
  return Object.keys(DETAILED_SERVICES).map((slug) => ({
    slug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = DETAILED_SERVICES[slug];

  if (!service) {
    return {
      title: "Service Not Found",
    };
  }

  return {
    title: `${service.title} | HireNex IT Solutions`,
    description: service.heroDescription,
    openGraph: {
      title: service.title,
      description: service.heroDescription,
      url: `/services/${slug}`,
      images: [
        {
          url: service.heroImage,
          width: 1200,
          height: 630,
          alt: service.title,
        },
      ],
      type: "article",
      siteName: "HireNex IT Solutions",
    },
    twitter: {
      card: "summary_large_image",
      site: "@hirenex",
      title: service.title,
      description: service.heroDescription,
      images: [service.heroImage],
    },
    alternates: {
      canonical: `/services/${slug}`,
    },
  };
}

export default async function ServiceDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const service: ServiceDetail = DETAILED_SERVICES[slug];

  if (!service) {
    notFound();
  }

  const otherServices = SERVICES.filter((s) => s.slug !== slug).slice(0, 3);

  return (
    <div className="bg-white">
      {/* ─── 1. Hero Section (Dark Theme) ─── */}
      <section className="relative pt-32 pb-20 sm:pt-40 sm:pb-28 bg-navy-950 overflow-hidden">
        {/* Subtle decorative background blobs & grid */}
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
            <Link href="/services" className="hover:text-cyan-300 transition-colors">
              Services
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-gray-500" />
            <span className="text-cyan-300 font-semibold truncate max-w-xs">{service.title}</span>
          </nav>

          <div className="grid lg:grid-cols-12 gap-12 items-center">
            {/* Left Column: Heading, Description & CTAs */}
            <div className="lg:col-span-7 space-y-5">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass border border-white/10 text-cyan-300 text-xs font-bold shadow-sm">
                <Sparkles className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
                {service.badge}
              </div>

              <h1 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white leading-[1.15] tracking-tight">
                {service.title}
              </h1>

              <p className="text-base sm:text-lg font-semibold text-cyan-300 leading-snug">
                {service.tagline}
              </p>

              <p className="text-sm sm:text-base text-gray-300 leading-relaxed max-w-2xl">
                {service.heroDescription}
              </p>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <GradientButton href="/contact" size="md">
                  Get Started for Free
                  <ArrowRight className="w-4 h-4" />
                </GradientButton>
                <GradientButton
                  href="/contact"
                  variant="outline"
                  size="md"
                  className="!text-white !border-white/20 hover:!border-white/40 hover:!bg-white/10"
                >
                  <PhoneCall className="w-4 h-4 text-cyan-400" />
                  Talk to an Advisor
                </GradientButton>
              </div>

              {/* Trust Checkmarks */}
              <div className="flex flex-wrap items-center gap-y-2 gap-x-5 pt-1 text-xs text-gray-300 font-medium">
                <span className="flex items-center gap-1.5 text-gray-200">
                  <CheckCircle2 className="w-4 h-4 text-cyan-400" />
                  100% Free Initial Consultation
                </span>
                <span className="flex items-center gap-1.5 text-gray-200">
                  <CheckCircle2 className="w-4 h-4 text-cyan-400" />
                  Verified Senior Mentors
                </span>
                <span className="flex items-center gap-1.5 text-gray-200">
                  <CheckCircle2 className="w-4 h-4 text-cyan-400" />
                  Direct WhatsApp Support
                </span>
              </div>

              {/* Metrics Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-6 border-t border-white/10">
                {service.metrics.map((metric, i) => (
                  <div
                    key={i}
                    className="p-3.5 rounded-2xl glass border border-white/10 shadow-sm text-center"
                  >
                    <p className="text-xl sm:text-2xl font-black text-cyan-400 font-heading">
                      {metric.value}
                    </p>
                    <p className="text-[11px] sm:text-xs text-gray-300 font-medium mt-0.5">
                      {metric.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Column: Layered Hero Image Showcase */}
            <div className="lg:col-span-5 relative">
              <div className="relative mx-auto max-w-md lg:max-w-none">
                {/* Main Hero Card */}
                <div className="relative h-80 sm:h-[420px] w-full rounded-3xl overflow-hidden shadow-2xl border-4 border-white/20 bg-gray-900 group">
                  <Image
                    src={service.heroImage}
                    alt={service.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                    priority
                    sizes="(max-width: 768px) 100vw, 45vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-950/80 via-transparent to-black/20" />

                  {/* Bottom Image Overlay Badge */}
                  <div className="absolute bottom-4 left-4 right-4 p-4 rounded-2xl bg-white/95 backdrop-blur-md border border-white/40 shadow-lg flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-blue-100 flex items-center justify-center text-blue-700 shrink-0">
                        {iconMap[service.icon] || <Sparkles className="w-5 h-5" />}
                      </div>
                      <div>
                        <p className="text-xs font-bold text-navy-900 leading-tight">
                          HireNex IT Verified Service
                        </p>
                        <p className="text-[11px] text-gray-500 font-medium">
                          Guided by active IT professionals
                        </p>
                      </div>
                    </div>
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-bold shrink-0">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 animate-ping" />
                      Active
                    </span>
                  </div>
                </div>

                {/* Floating Top-Right Stat Card */}
                <div className="absolute -top-4 -right-4 sm:-right-6 p-3.5 rounded-2xl bg-white border border-gray-200 shadow-xl hidden sm:flex items-center gap-3 animate-bounce-subtle z-10">
                  <div className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold">
                    <Award className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-navy-900">100% Guaranteed</p>
                    <p className="text-[10px] text-gray-500">Quality Assured</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── 2. Visual Feature Showcases with Multiple Images (USER FOCUS) ─── */}
      <section className="py-20 bg-white border-b border-gray-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-bold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5" /> What Makes This Special
            </span>
            <h2 className="font-heading text-2xl sm:text-4xl font-bold text-navy-900 mt-3">
              Explore The Experience & Key Highlights
            </h2>
            <p className="text-gray-600 mt-2.5 text-sm sm:text-base">
              Here is a deep dive into what you experience and gain with our {service.title}.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {service.featureShowcases.map((feature, i) => (
              <div
                key={i}
                className="group rounded-3xl bg-gray-50/80 border border-gray-200 overflow-hidden shadow-sm hover:shadow-xl hover:border-blue-400/60 transition-all duration-300 flex flex-col justify-between"
              >
                {/* Feature Image Card */}
                <div>
                  <div className="relative h-52 w-full overflow-hidden bg-gray-200">
                    <Image
                      src={feature.image}
                      alt={feature.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                      sizes="(max-width: 768px) 100vw, 33vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                    <span className="absolute top-3.5 left-3.5 px-3 py-1 rounded-full bg-white/90 backdrop-blur-md text-navy-900 text-xs font-bold shadow-sm">
                      {feature.tag}
                    </span>
                  </div>

                  {/* Content Area */}
                  <div className="p-6">
                    <h3 className="text-lg font-heading font-bold text-navy-900 group-hover:text-blue-700 transition-colors mb-2">
                      {feature.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-gray-600 leading-relaxed mb-4">
                      {feature.description}
                    </p>

                    {/* Benefit Checklist */}
                    <div className="space-y-2 pt-2 border-t border-gray-200">
                      {feature.benefits.map((benefit, bIdx) => (
                        <div key={bIdx} className="flex items-start gap-2 text-xs font-medium text-gray-700">
                          <CheckCircle2 className="w-4 h-4 text-cyan-600 shrink-0 mt-0.5" />
                          <span>{benefit}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="px-6 pb-6 pt-2">
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-700 hover:text-blue-800 hover:underline"
                  >
                    Learn more about this <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── 3. Visual Before vs With HireNex Comparison ─── */}
      <section className="py-20 bg-gray-50 border-b border-gray-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            {/* Left Column: Context & Real Secondary Visual */}
            <div className="lg:col-span-5 space-y-6">
              <div>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-100 text-blue-800 text-xs font-bold uppercase tracking-wider">
                  <Zap className="w-3.5 h-3.5" /> The HireNex Difference
                </span>
                <h2 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-bold text-navy-900 mt-3 leading-tight">
                  {service.whyItMatters.title}
                </h2>
                <p className="text-sm sm:text-base text-gray-600 leading-relaxed mt-3">
                  {service.whyItMatters.description}
                </p>
              </div>

              {/* Secondary Visual Image */}
              <div className="relative h-64 sm:h-72 w-full rounded-3xl overflow-hidden shadow-lg border border-gray-200 bg-gray-100">
                <Image
                  src={service.secondaryImage}
                  alt={service.whyItMatters.title}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 40vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-900/60 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <p className="text-xs font-bold uppercase tracking-wider text-blue-200">
                    Proven Methodology
                  </p>
                  <p className="text-sm font-semibold">
                    100% Practical, Transparent & Student-Centric
                  </p>
                </div>
              </div>
            </div>

            {/* Right Column: Side-by-Side Comparison Box */}
            <div className="lg:col-span-7">
              <div className="grid sm:grid-cols-2 gap-4 bg-white p-6 sm:p-8 rounded-3xl border border-gray-200 shadow-md">
                {/* Without HireNex */}
                <div className="p-5 rounded-2xl bg-rose-50/50 border border-rose-100 flex flex-col justify-between">
                  <div>
                    <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-100 text-rose-800 text-xs font-bold mb-4">
                      <X className="w-3.5 h-3.5" /> Without HireNex
                    </div>
                    <p className="text-xs text-rose-900 font-semibold mb-3">
                      The traditional frustrating process:
                    </p>
                    <ul className="space-y-3">
                      {service.comparison.without.map((item, i) => (
                        <li key={i} className="flex items-start gap-2.5 text-xs text-gray-600">
                          <X className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* With HireNex */}
                <div className="p-5 rounded-2xl bg-blue-50/50 border border-blue-200/80 flex flex-col justify-between shadow-sm">
                  <div>
                    <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-600 text-white text-xs font-bold mb-4 shadow-sm">
                      <Check className="w-3.5 h-3.5" /> With HireNex IT
                    </div>
                    <p className="text-xs text-blue-900 font-semibold mb-3">
                      Our streamlined guaranteed path:
                    </p>
                    <ul className="space-y-3">
                      {service.comparison.with.map((item, i) => (
                        <li key={i} className="flex items-start gap-2.5 text-xs text-navy-900 font-medium">
                          <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── 4. Step-by-Step Working Process ─── */}
      <section className="py-20 bg-white border-b border-gray-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-bold uppercase tracking-wider">
              <Clock className="w-3.5 h-3.5" /> Simple 4-Step Process
            </span>
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-navy-900 mt-2">
              How We Work With You Step-by-Step
            </h2>
            <p className="text-gray-600 mt-2 text-xs sm:text-sm">
              A transparent, hassle-free roadmap designed to get you fast and predictable results.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {service.process.map((step, idx) => (
              <div
                key={step.step}
                className="relative p-6 rounded-3xl bg-gray-50 border border-gray-200 hover:border-blue-400/60 hover:bg-white hover:shadow-lg transition-all duration-300 flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-3xl font-heading font-black text-blue-600 group-hover:text-blue-700 transition-colors">
                      {step.step}
                    </span>
                    <span className="w-8 h-8 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center font-bold text-xs">
                      0{idx + 1}
                    </span>
                  </div>
                  <h3 className="text-base font-heading font-bold text-navy-900 mb-2">
                    {step.title}
                  </h3>
                  <p className="text-xs text-gray-600 leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── 5. What You Receive (Deliverables) ─── */}
      <section className="py-20 bg-gray-50 border-b border-gray-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-100 text-blue-800 text-xs font-bold uppercase tracking-wider">
              <ShieldCheck className="w-3.5 h-3.5" /> What You Receive
            </span>
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-navy-900 mt-2">
              Everything Included In This Service
            </h2>
            <p className="text-gray-600 mt-2 text-xs sm:text-sm">
              Complete tangible assets and dedicated support to propel your IT career.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {service.deliverables.map((item, i) => (
              <div
                key={i}
                className="p-6 rounded-3xl bg-white border border-gray-200 hover:border-blue-400 hover:shadow-xl transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-700 flex items-center justify-center mb-5 shadow-inner">
                    {iconMap[item.icon] || <CheckCircle2 className="w-6 h-6" />}
                  </div>
                  <h3 className="text-sm font-heading font-bold text-navy-900 mb-2">
                    {item.title}
                  </h3>
                  <p className="text-xs text-gray-600 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-gray-100 flex items-center gap-1 text-[11px] font-bold text-cyan-700">
                  <CheckCircle2 className="w-3.5 h-3.5" /> Included in package
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── 6. Who Is This Best For & Verified Student Testimonial ─── */}
      <section className="py-20 bg-white border-b border-gray-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-10 items-center">
            {/* Target Personas (7 cols) */}
            <div className="lg:col-span-7 space-y-6">
              <div>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-bold uppercase tracking-wider">
                  <Users className="w-3.5 h-3.5" /> Target Audience
                </span>
                <h2 className="font-heading text-2xl sm:text-3xl font-bold text-navy-900 mt-2">
                  Who Is This Service Best For?
                </h2>
                <p className="text-gray-600 text-xs sm:text-sm mt-1">
                  Tailored specifically to match the needs of these candidate profiles.
                </p>
              </div>

              <div className="grid sm:grid-cols-3 gap-4">
                {service.targetAudience.map((persona, i) => (
                  <div
                    key={i}
                    className="p-5 rounded-2xl bg-gray-50 border border-gray-200 hover:bg-white hover:border-blue-300 hover:shadow-md transition-all flex flex-col justify-between"
                  >
                    <div>
                      <div className="w-8 h-8 rounded-xl bg-blue-100 text-blue-700 flex items-center justify-center mb-3">
                        {iconMap[persona.icon] || <Users className="w-4 h-4" />}
                      </div>
                      <h3 className="text-xs font-heading font-bold text-navy-900 mb-1">
                        {persona.title}
                      </h3>
                      <p className="text-[11px] text-gray-600 leading-relaxed">
                        {persona.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Verified Testimonial Card (5 cols) */}
            <div className="lg:col-span-5">
              <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-blue-900 via-navy-900 to-slate-900 text-white shadow-xl relative overflow-hidden">
                <div className="absolute top-0 right-0 w-40 h-40 bg-blue-500/20 rounded-full blur-3xl" />

                {/* Stars */}
                <div className="flex items-center gap-1 text-amber-400 mb-4">
                  {[...Array(service.testimonial.rating)].map((_, idx) => (
                    <Star key={idx} className="w-4 h-4 fill-amber-400" />
                  ))}
                  <span className="text-xs font-bold text-blue-200 ml-2">5.0 Verified Student Review</span>
                </div>

                <blockquote className="text-xs sm:text-sm text-gray-200 leading-relaxed italic mb-6">
                  &ldquo;{service.testimonial.quote}&rdquo;
                </blockquote>

                <div className="flex items-center gap-3.5 pt-4 border-t border-white/10">
                  <div className="relative w-12 h-12 rounded-full overflow-hidden border-2 border-cyan-400 bg-gray-700 shrink-0">
                    <Image
                      src={service.testimonial.avatar}
                      alt={service.testimonial.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-white font-heading">
                      {service.testimonial.name}
                    </h4>
                    <p className="text-xs text-cyan-300 font-medium">
                      {service.testimonial.role} @ {service.testimonial.company}
                    </p>
                    {service.testimonial.salaryHike && (
                      <span className="inline-block mt-1 px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 text-[10px] font-bold">
                        {service.testimonial.salaryHike}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── 7. FAQs & Advisor Direct Booking Widget ─── */}
      <section className="py-20 bg-gray-50 border-b border-gray-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-10 items-start">
            {/* FAQs (7 cols) */}
            <div className="lg:col-span-7">
              <div className="mb-8">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-700 uppercase tracking-wider">
                  <HelpCircle className="w-4 h-4" /> Got Questions?
                </span>
                <h2 className="font-heading text-2xl sm:text-3xl font-bold text-navy-900 mt-2">
                  Frequently Asked Questions
                </h2>
                <p className="text-gray-600 text-xs sm:text-sm mt-1">
                  Everything you need to know before starting.
                </p>
              </div>

              <div className="space-y-4">
                {service.faqs.map((faq, i) => (
                  <div
                    key={i}
                    className="p-5 sm:p-6 rounded-2xl bg-white border border-gray-200 shadow-sm"
                  >
                    <h3 className="text-sm font-heading font-bold text-navy-900 mb-2 flex items-start gap-2">
                      <span className="text-blue-700 font-black">Q.</span>
                      <span>{faq.question}</span>
                    </h3>
                    <p className="text-xs sm:text-sm text-gray-600 leading-relaxed pl-5">
                      {faq.answer}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Advisor Direct Contact Card (5 cols) */}
            <div className="lg:col-span-5 sticky top-28">
              <div className="p-6 sm:p-8 rounded-3xl bg-white border-2 border-blue-200/80 shadow-lg text-center">
                <div className="relative w-16 h-16 rounded-full overflow-hidden mx-auto mb-4 border-2 border-blue-600 shadow-md">
                  <Image
                    src="https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=200&auto=format&fit=crop&q=80"
                    alt="Senior Career Advisor"
                    fill
                    className="object-cover"
                  />
                </div>
                <h3 className="text-lg font-heading font-bold text-navy-900">
                  Have Custom Requirements?
                </h3>
                <p className="text-xs text-gray-600 mt-1.5 mb-6 max-w-sm mx-auto">
                  Talk directly with our senior career counselor for a free 15-minute 1-on-1 discussion.
                </p>

                <div className="space-y-3">
                  <GradientButton href="/contact" size="md" className="w-full justify-center">
                    <Calendar className="w-4 h-4" /> Book Free 1-on-1 Call
                  </GradientButton>

                  <a
                    href={`https://wa.me/${BRAND.whatsapp.replace(/[^0-9]/g, "")}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-bold shadow-md transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" />
                    Chat on WhatsApp Now
                  </a>
                </div>

                <p className="text-[11px] text-gray-400 mt-4">
                  ⚡ Typically responds within 15 minutes
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── 8. Explore Other Services with Rich Photos ─── */}
      <section className="py-20 bg-white border-b border-gray-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-4 mb-10">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-blue-700">
                Explore More
              </span>
              <h2 className="font-heading text-xl sm:text-2xl font-bold text-navy-900 mt-1">
                Other Helpful Services For You
              </h2>
            </div>
            <Link
              href="/services"
              className="text-xs sm:text-sm font-bold text-blue-700 hover:underline flex items-center gap-1"
            >
              View All Services <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {otherServices.map((other) => (
              <Link
                key={other.slug}
                href={`/services/${other.slug}`}
                className="group rounded-3xl bg-gray-50 border border-gray-200 hover:border-blue-400 hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col justify-between"
              >
                <div>
                  <div className="relative h-44 w-full bg-gray-200 overflow-hidden">
                    <Image
                      src={other.image}
                      alt={other.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                      sizes="(max-width: 768px) 100vw, 33vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                  </div>
                  <div className="p-5">
                    <h3 className="text-base font-heading font-bold text-navy-900 group-hover:text-blue-700 transition-colors">
                      {other.title}
                    </h3>
                    <p className="text-xs text-gray-600 line-clamp-2 mt-1.5 leading-relaxed">
                      {other.description}
                    </p>
                  </div>
                </div>
                <div className="px-5 pb-5 pt-1 text-xs font-bold text-blue-700 flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                  Explore Details <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ─── 9. High Impact Bottom CTA Banner ─── */}
      <section className="py-20 bg-gradient-to-r from-blue-800 via-blue-700 to-cyan-600 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl pointer-events-none" />
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center space-y-5 relative z-10">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 backdrop-blur-md text-white text-xs font-bold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" /> Fast-Track Your IT Career
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-tight">
            Ready to Get Started with {service.title}?
          </h2>
          <p className="text-sm sm:text-base text-blue-100 max-w-xl mx-auto leading-relaxed">
            Take the first step toward your dream job today. Talk to our senior advisor for free guidance and transparent pricing.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 pt-3">
            <GradientButton
              href="/contact"
              size="lg"
              className="!bg-white !text-blue-900 hover:!bg-gray-100 !shadow-2xl font-bold"
            >
              Talk to an Advisor Now
              <ArrowRight className="w-4 h-4 text-blue-700" />
            </GradientButton>
            <a
              href={`https://wa.me/${BRAND.whatsapp.replace(/[^0-9]/g, "")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-7 py-4 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white text-sm font-bold shadow-xl transition-all"
            >
              <MessageCircle className="w-4 h-4" />
              WhatsApp Us
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
