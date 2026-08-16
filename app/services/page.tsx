"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { SectionHeading } from "@/components/section-heading";
import { GradientButton } from "@/components/gradient-button";
import { PixelParticles } from "@/components/pixel-particles";
import { SERVICES, BRAND } from "@/lib/constants";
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
  ShieldCheck,
  Zap,
  Users,
  Briefcase,
  Layers,
  ArrowRight,
  Star,
  PhoneCall,
  MessageCircle,
  HelpCircle,
  TrendingUp,
  Clock,
  Award,
  ChevronRight,
  Filter,
} from "lucide-react";
import Link from "next/link";
import Image from "next/image";

const serviceIcons: Record<string, React.ReactNode> = {
  GraduationCap: <GraduationCap className="w-5 h-5 text-blue-700" />,
  FileText: <FileText className="w-5 h-5 text-blue-700" />,
  UserCheck: <UserCheck className="w-5 h-5 text-blue-700" />,
  Terminal: <Terminal className="w-5 h-5 text-blue-700" />,
  Headphones: <Headphones className="w-5 h-5 text-blue-700" />,
  Linkedin: <Link2 className="w-5 h-5 text-blue-700" />,
  Compass: <Compass className="w-5 h-5 text-blue-700" />,
  Megaphone: <Megaphone className="w-5 h-5 text-blue-700" />,
};

const CATEGORIES = [
  { id: "all", label: "All Services" },
  { id: "training", label: "Training & Skills" },
  { id: "branding", label: "Resume & LinkedIn" },
  { id: "interview", label: "Interview & Tests" },
  { id: "placement", label: "Placement & Job Support" },
] as const;

type CategoryId = (typeof CATEGORIES)[number]["id"];

const SERVICE_CATEGORY_MAP: Record<string, CategoryId> = {
  "online-training": "training",
  "resume-building": "branding",
  "interview-support": "interview",
  "coding-test-support": "interview",
  "job-support": "placement",
  "linkedin-optimization": "branding",
  "career-counseling": "training",
  "profile-marketing": "placement",
};

const SERVICE_HIGHLIGHTS = [
  {
    icon: <Zap className="w-6 h-6 text-blue-700" />,
    title: "Fast-Track Placement",
    desc: "Average 3 to 5 weeks from initial profile optimization to corporate interview calls.",
    metric: "3-5 Weeks",
  },
  {
    icon: <Users className="w-6 h-6 text-blue-700" />,
    title: "1-on-1 Senior Mentorship",
    desc: "Direct coaching by active software engineers working in top global enterprises.",
    metric: "150+ Mentors",
  },
  {
    icon: <Briefcase className="w-6 h-6 text-blue-700" />,
    title: "200+ Hiring Partners",
    desc: "Direct resume submissions to verified HR managers skipping crowded job boards.",
    metric: "200+ Partners",
  },
  {
    icon: <ShieldCheck className="w-6 h-6 text-blue-700" />,
    title: "100% Guaranteed Support",
    desc: "Comprehensive guidance until you receive and finalize your formal offer letter.",
    metric: "95% Success",
  },
];

const SUCCESS_STORIES = [
  {
    name: "Rahul Sharma",
    role: "Junior Data Analyst",
    company: "Cognizant",
    salary: "6.5 LPA",
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&auto=format&fit=crop&q=80",
    quote: "Hire Nex gave me the confidence and practical skills to switch from mechanical to IT. Placed within 4 weeks!",
    service: "Online IT Training",
  },
  {
    name: "Pooja Verma",
    role: "Business Analyst",
    company: "Deloitte",
    salary: "8.2 LPA",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=200&auto=format&fit=crop&q=80",
    quote: "The ATS resume makeover immediately generated 4 interview calls in just 10 days after 2 months of silence.",
    service: "Resume Making",
  },
  {
    name: "Amit Kulkarni",
    role: "Software Engineer",
    company: "Infosys",
    salary: "7.0 LPA",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&auto=format&fit=crop&q=80",
    quote: "The mock interview practice with senior engineers helped me answer tricky technical and HR rounds smoothly.",
    service: "Interview Practice",
  },
];

const FAQS = [
  {
    q: "How do I choose the right service for my background?",
    a: "You can book a free 15-minute 1-on-1 counseling call with our senior advisors. We evaluate your college degree, past experience, and career goals to recommend the exact services you need.",
  },
  {
    q: "Are the training and mentorship sessions conducted online?",
    a: "Yes, 100% live and online via Zoom and Google Meet with screen sharing, live doubt clearing, and recorded video archives.",
  },
  {
    q: "Is placement assistance really 100% free for candidates?",
    a: "Yes! Direct profile marketing and candidate referral drives are completely free for job seekers. Our corporate hiring partners sponsor our platform.",
  },
  {
    q: "How soon can I expect interview calls?",
    a: "Most candidates start receiving recruiter interview calls within 2 to 4 weeks once their resume and portfolio are optimized and circulated to our hiring network.",
  },
];

export default function ServicesPage() {
  const [activeCategory, setActiveCategory] = useState<CategoryId>("all");

  const filteredServices =
    activeCategory === "all"
      ? SERVICES
      : SERVICES.filter((s) => SERVICE_CATEGORY_MAP[s.slug] === activeCategory);

  return (
    <div className="bg-white min-h-screen">
      {/* ─── 1. Hero Section (Dark Theme) ─── */}
      <section className="relative pt-32 pb-20 sm:pt-40 sm:pb-28 bg-navy-950 overflow-hidden">
        {/* Glow & Particles */}
        <div className="absolute inset-0 dot-grid-dark opacity-60" />
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] bg-gradient-to-tr from-blue-600/20 via-cyan-400/10 to-transparent blur-[120px] pointer-events-none" />
        <div className="absolute bottom-0 right-0 w-[400px] h-[400px] blob blob-cyan opacity-20 pointer-events-none" />
        <PixelParticles count={10} />

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass border border-white/10 text-xs font-semibold text-cyan-300 mb-6 shadow-md">
            <Sparkles className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
            End-to-End IT Career & Staffing Solutions
          </div>

          {/* Heading */}
          <h1 className="font-heading text-3xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-[1.15] tracking-tight max-w-4xl mx-auto mb-6">
            Everything You Need to Learn, Prepare & <br className="hidden sm:block" />
            <span className="text-shimmer">Get Placed in Top IT Companies</span>
          </h1>

          {/* Subtitle */}
          <p className="text-base sm:text-lg text-gray-300 max-w-3xl mx-auto leading-relaxed mb-10">
            From live teacher-led training and ATS resume building to 1-on-1 mock interviews and direct HR referrals — we provide a guaranteed roadmap to launch or accelerate your tech career.
          </p>

          {/* Trust Metrics Ribbon */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-4xl mx-auto">
            <div className="glass rounded-2xl p-4 border border-white/10 text-center">
              <p className="text-2xl font-black text-cyan-400 font-heading">500+</p>
              <p className="text-xs text-gray-300 font-medium mt-0.5">Successful Placements</p>
            </div>
            <div className="glass rounded-2xl p-4 border border-white/10 text-center">
              <p className="text-2xl font-black text-cyan-400 font-heading">95%</p>
              <p className="text-xs text-gray-300 font-medium mt-0.5">Offer Success Rate</p>
            </div>
            <div className="glass rounded-2xl p-4 border border-white/10 text-center">
              <p className="text-2xl font-black text-cyan-400 font-heading">200+</p>
              <p className="text-xs text-gray-300 font-medium mt-0.5">Hiring Companies</p>
            </div>
            <div className="glass rounded-2xl p-4 border border-white/10 text-center">
              <p className="text-2xl font-black text-cyan-300 font-heading">48 Hours</p>
              <p className="text-xs text-gray-300 font-medium mt-0.5">Fast-Track Turnaround</p>
            </div>
          </div>
        </div>
      </section>

      {/* ─── 2. 4 Value Pillars Bar ─── */}
      <section className="py-12 bg-white border-b border-gray-200/80">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {SERVICE_HIGHLIGHTS.map((h, i) => (
              <div
                key={i}
                className="p-5 rounded-2xl bg-gray-50 border border-gray-200/80 hover:bg-white hover:border-blue-300 hover:shadow-lg transition-all duration-300 flex flex-col justify-between"
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="p-2.5 rounded-xl bg-blue-100/70 text-blue-700 shrink-0">
                    {h.icon}
                  </div>
                  <span className="px-2.5 py-0.5 rounded-full bg-blue-50 text-blue-800 text-[11px] font-bold">
                    {h.metric}
                  </span>
                </div>
                <div>
                  <h3 className="text-sm font-heading font-bold text-navy-900 mb-1">
                    {h.title}
                  </h3>
                  <p className="text-xs text-gray-600 leading-relaxed">
                    {h.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── 3. Interactive Category Filter & Services Showcase ─── */}
      <section className="py-20 bg-gray-50 border-b border-gray-200" id="services-grid">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Section Heading */}
          <div className="text-center max-w-3xl mx-auto mb-10">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-100 text-blue-800 text-xs font-bold uppercase tracking-wider">
              <Layers className="w-3.5 h-3.5" /> Explore All Offerings
            </span>
            <h2 className="font-heading text-2xl sm:text-4xl font-bold text-navy-900 mt-2.5">
              Choose the Service That Fits Your Goal
            </h2>
            <p className="text-gray-600 mt-2 text-xs sm:text-sm">
              Click any category below to filter our specialized offerings or click any service card to view complete syllabus and deliverables.
            </p>
          </div>

          {/* Category Filter Pills */}
          <div className="flex items-center justify-center gap-2 overflow-x-auto pb-4 scrollbar-none mb-12">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-4 py-2 rounded-full text-xs font-bold transition-all shrink-0 cursor-pointer shadow-xs ${
                  activeCategory === cat.id
                    ? "bg-blue-700 text-white shadow-md shadow-blue-700/20 scale-105"
                    : "bg-white text-navy-900 border border-gray-200 hover:border-blue-300 hover:bg-blue-50/50"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* 8 Services Grid */}
          <div className="grid md:grid-cols-2 gap-8">
            <AnimatePresence mode="popLayout">
              {filteredServices.map((service, index) => (
                <motion.div
                  key={service.slug}
                  layout
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.25 }}
                  className="group rounded-3xl bg-white border border-gray-200/90 overflow-hidden shadow-sm hover:shadow-2xl hover:border-blue-400/80 transition-all duration-300 flex flex-col justify-between"
                >
                  {/* Top Image + Content */}
                  <div>
                    <div className="relative h-56 w-full overflow-hidden bg-gray-100">
                      <Image
                        src={service.image}
                        alt={service.title}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                        sizes="(max-width: 768px) 100vw, 50vw"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-navy-950/70 via-transparent to-transparent" />

                      {/* Top Badges */}
                      <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
                        <span className="p-2 rounded-xl bg-white/95 backdrop-blur-md text-blue-700 shadow-md">
                          {serviceIcons[service.icon]}
                        </span>
                        {service.popular && (
                          <span className="px-3 py-1 rounded-full bg-blue-600 text-white text-xs font-bold shadow-md flex items-center gap-1">
                            <Sparkles className="w-3 h-3" /> Most Popular
                          </span>
                        )}
                      </div>

                      {/* Bottom Title on Image for Mobile / Desktop */}
                      <div className="absolute bottom-4 left-4 right-4 text-white">
                        <h3 className="font-heading text-xl font-bold leading-snug drop-shadow-sm">
                          {service.title}
                        </h3>
                      </div>
                    </div>

                    {/* Card Body */}
                    <div className="p-6">
                      <p className="text-xs sm:text-sm text-gray-600 leading-relaxed mb-5">
                        {service.description}
                      </p>

                      {/* Feature Checklist */}
                      <div className="space-y-2.5 pt-4 border-t border-gray-100">
                        <p className="text-[11px] font-bold text-gray-400 uppercase tracking-wider">
                          Key Inclusions:
                        </p>
                        <div className="grid sm:grid-cols-2 gap-2">
                          {service.features.map((feature, fIdx) => (
                            <div
                              key={fIdx}
                              className="flex items-start gap-2 text-xs font-medium text-navy-900"
                            >
                              <CheckCircle2 className="w-4 h-4 text-cyan-600 shrink-0 mt-0.5" />
                              <span className="line-clamp-1">{feature}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Card Actions Footer */}
                  <div className="px-6 pb-6 pt-2 bg-gray-50/50 border-t border-gray-100 flex flex-wrap items-center justify-between gap-3">
                    <Link
                      href={`/services/${service.slug}`}
                      className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-blue-700 hover:text-blue-800 hover:underline"
                    >
                      View Full Details & Syllabus <ArrowRight className="w-4 h-4" />
                    </Link>
                    <GradientButton href="/contact" size="sm">
                      Book Free Call
                    </GradientButton>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* ─── 4. 4-Step End-to-End Success Roadmap ─── */}
      <section className="py-20 bg-white border-b border-gray-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            label="Structured Workflow"
            title="How We Guide You to Your Next Job Offer"
            subtitle="A transparent, step-by-step roadmap from initial profile assessment to offer letter signing."
          />

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
            {[
              {
                step: "01",
                title: "1-on-1 Career Diagnostic",
                desc: "We analyze your past education, resume, and technical goals to build a clear, realistic action roadmap.",
                icon: <Compass className="w-6 h-6 text-blue-700" />,
              },
              {
                step: "02",
                title: "Live Skills & Project Labs",
                desc: "Learn in-demand practical tools and build 4+ portfolio-ready capstone projects with active IT mentors.",
                icon: <GraduationCap className="w-6 h-6 text-blue-700" />,
              },
              {
                step: "03",
                title: "ATS Resume & Mock Coaching",
                desc: "We craft an ATS-compliant resume, optimize your LinkedIn, and rehearse video mock interview calls.",
                icon: <UserCheck className="w-6 h-6 text-blue-700" />,
              },
              {
                step: "04",
                title: "Direct Placement & Referral",
                desc: "We forward your verified profile to hiring managers across 200+ partner companies for direct interview calls.",
                icon: <Megaphone className="w-6 h-6 text-blue-700" />,
              },
            ].map((step, idx) => (
              <div
                key={step.step}
                className="relative p-6 rounded-3xl bg-gray-50 border border-gray-200 hover:bg-white hover:border-blue-400 hover:shadow-xl transition-all duration-300 flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 rounded-2xl bg-blue-100 text-blue-700 flex items-center justify-center group-hover:scale-110 transition-transform">
                      {step.icon}
                    </div>
                    <span className="text-3xl font-heading font-black text-blue-600">
                      {step.step}
                    </span>
                  </div>
                  <h3 className="text-base font-heading font-bold text-navy-900 mb-2">
                    {step.title}
                  </h3>
                  <p className="text-xs text-gray-600 leading-relaxed">
                    {step.desc}
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-gray-200/60 flex items-center gap-1 text-[11px] font-bold text-blue-700">
                  <CheckCircle2 className="w-3.5 h-3.5" /> Stage 0{idx + 1} Included
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── 5. Real Student Success Stories with Photos ─── */}
      <section className="py-20 bg-gray-50 border-b border-gray-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-100 text-blue-800 text-xs font-bold uppercase tracking-wider">
              <Award className="w-3.5 h-3.5" /> Proven Results
            </span>
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-navy-900 mt-2">
              Real Candidates Placed in Top Companies
            </h2>
            <p className="text-gray-600 mt-1.5 text-xs sm:text-sm">
              See how our candidates transformed their careers through our structured services.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {SUCCESS_STORIES.map((story, i) => (
              <div
                key={i}
                className="p-6 rounded-3xl bg-white border border-gray-200 shadow-sm hover:shadow-xl hover:border-blue-300 transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-1 text-amber-400 mb-3">
                    {[...Array(5)].map((_, sIdx) => (
                      <Star key={sIdx} className="w-4 h-4 fill-amber-400" />
                    ))}
                    <span className="text-xs text-gray-500 font-semibold ml-1.5">5.0</span>
                  </div>
                  <p className="text-xs sm:text-sm text-gray-700 leading-relaxed italic mb-6">
                    &ldquo;{story.quote}&rdquo;
                  </p>
                </div>

                <div className="flex items-center gap-3.5 pt-4 border-t border-gray-100">
                  <div className="relative w-12 h-12 rounded-full overflow-hidden border-2 border-blue-600 bg-gray-100 shrink-0">
                    <Image
                      src={story.image}
                      alt={story.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-navy-900 font-heading">
                      {story.name}
                    </h4>
                    <p className="text-xs text-blue-700 font-medium">
                      {story.role} @ <span className="font-bold">{story.company}</span>
                    </p>
                    <span className="inline-block mt-0.5 px-2 py-0.2 rounded bg-emerald-100 text-emerald-800 text-[10px] font-bold">
                      {story.salary}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── 6. FAQs & Sticky Advisor Consultation Card ─── */}
      <section className="py-20 bg-white border-b border-gray-200">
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
                  Everything you need to know about our services, pricing, and placement processes.
                </p>
              </div>

              <div className="space-y-4">
                {FAQS.map((faq, i) => (
                  <div
                    key={i}
                    className="p-5 sm:p-6 rounded-2xl bg-gray-50 border border-gray-200 shadow-xs"
                  >
                    <h3 className="text-sm font-heading font-bold text-navy-900 mb-2 flex items-start gap-2">
                      <span className="text-blue-700 font-black">Q.</span>
                      <span>{faq.q}</span>
                    </h3>
                    <p className="text-xs sm:text-sm text-gray-600 leading-relaxed pl-5">
                      {faq.a}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Advisor Booking Card (5 cols) */}
            <div className="lg:col-span-5 sticky top-28">
              <div className="p-6 sm:p-8 rounded-3xl bg-gray-50 border-2 border-blue-200/90 shadow-xl text-center">
                <div className="relative w-16 h-16 rounded-full overflow-hidden mx-auto mb-4 border-2 border-blue-600 shadow-md">
                  <Image
                    src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=200&auto=format&fit=crop&q=80"
                    alt="Senior Career Counselor"
                    fill
                    className="object-cover"
                  />
                </div>
                <h3 className="text-lg font-heading font-bold text-navy-900">
                  Unsure Which Service You Need?
                </h3>
                <p className="text-xs text-gray-600 mt-1.5 mb-6 max-w-sm mx-auto">
                  Speak directly with our senior career counselor for free personalized advice tailored to your resume.
                </p>

                <div className="space-y-3">
                  <GradientButton href="/contact" size="md" className="w-full justify-center">
                    <PhoneCall className="w-4 h-4" /> Book Free 1-on-1 Call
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

      {/* ─── 7. High-Conversion Bottom CTA Banner ─── */}
      <section className="py-20 bg-gradient-to-r from-blue-800 via-blue-700 to-cyan-600 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl pointer-events-none" />
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center space-y-5 relative z-10">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 backdrop-blur-md text-white text-xs font-bold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" /> Start Your Career Journey Today
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-tight">
            Ready to Land Your Dream IT Job?
          </h2>
          <p className="text-sm sm:text-base text-blue-100 max-w-xl mx-auto leading-relaxed">
            Join hundreds of candidates who accelerated their placement timeline with Hire Nex IT Solutions. Talk to an advisor today for free.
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
