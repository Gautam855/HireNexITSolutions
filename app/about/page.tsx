"use client";

import { motion } from "framer-motion";
import { PixelParticles } from "@/components/pixel-particles";
import { GradientButton } from "@/components/gradient-button";
import { BRAND, WHY_CHOOSE_US } from "@/lib/constants";
import {
  Zap,
  Target,
  Trophy,
  Heart,
  Crosshair,
  Eye,
  CheckCircle2,
  Users,
  Briefcase,
  ShieldCheck,
  Building2,
  GraduationCap,
  Sparkles,
  ArrowRight,
  MessageCircle,
  PhoneCall,
  Award,
  Globe,
  TrendingUp,
  Handshake,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const iconMap: Record<string, React.ReactNode> = {
  Zap: <Zap className="w-6 h-6 text-blue-700" />,
  Target: <Target className="w-6 h-6 text-blue-700" />,
  Trophy: <Trophy className="w-6 h-6 text-blue-700" />,
  Heart: <Heart className="w-6 h-6 text-blue-700" />,
};

const CULTURE_GALLERY = [
  {
    title: "Live 1-on-1 Mentorship Labs",
    desc: "Hands-on screen-sharing sessions where senior tech leads debug code, explain real architecture, and guide student capstones.",
    image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800&auto=format&fit=crop&q=80",
    badge: "Practical Training",
  },
  {
    title: "Corporate Placement Drives",
    desc: "Direct interview scheduling with HR managers across 200+ partner companies, bypassing crowded job portals.",
    image: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=800&auto=format&fit=crop&q=80",
    badge: "Direct Hiring",
  },
  {
    title: "ATS Resume & Mock Coaching",
    desc: "Personalized resume rewriting and rigorous mock interviews with scoring rubrics to guarantee first-round clearance.",
    image: "https://images.unsplash.com/photo-1531482615713-2afd69097998?w=800&auto=format&fit=crop&q=80",
    badge: "Interview Prep",
  },
  {
    title: "Industry Networking & Growth",
    desc: "A collaborative community of 500+ placed alumni sharing real company interview questions and internal job referrals.",
    image: "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=800&auto=format&fit=crop&q=80",
    badge: "Alumni Network",
  },
];

const MENTORS = [
  {
    name: "Vikram Malhotra",
    role: "Head of Technical Training",
    experience: "12+ Years in Full Stack & Cloud",
    image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&auto=format&fit=crop&q=80",
    specialty: "Java, Microservices, React & AWS",
    exCompany: "Ex-Microsoft Lead",
  },
  {
    name: "Ananya Deshmukh",
    role: "Lead Data Science Mentor",
    experience: "9+ Years in Big Data & ML",
    image: "https://images.unsplash.com/photo-1551836248-4822eb99767c?w=400&auto=format&fit=crop&q=80",
    specialty: "Python, SQL, Power BI & Scikit-Learn",
    exCompany: "Ex-IBM Senior Analyst",
  },
  {
    name: "Rajesh Kumar",
    role: "Placement & HR Operations Lead",
    experience: "11+ Years Corporate Hiring",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&auto=format&fit=crop&q=80",
    specialty: "Talent Acquisition & Enterprise Hiring",
    exCompany: "Corporate HR Specialist",
  },
  {
    name: "Neha Sundaram",
    role: "Business Analysis & Agile Coach",
    experience: "8+ Years in Product Management",
    image: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=400&auto=format&fit=crop&q=80",
    specialty: "Agile, Scrum, JIRA & BRD Writing",
    exCompany: "Ex-Google BA Lead",
  },
];

const PILLARS = [
  {
    icon: <Crosshair className="w-7 h-7 text-blue-700" />,
    title: "Our Mission",
    desc: "To eliminate the painful gap between college theory and real corporate tech jobs by delivering rigorous, project-first training and guaranteed hiring fast-tracks.",
    image: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=600&auto=format&fit=crop&q=80",
  },
  {
    icon: <Eye className="w-7 h-7 text-blue-700" />,
    title: "Our Vision",
    desc: "To become the global gold standard in IT career acceleration — recognized by tech enterprises worldwide for producing the most job-ready software engineering talent.",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=600&auto=format&fit=crop&q=80",
  },
  {
    icon: <ShieldCheck className="w-7 h-7 text-blue-700" />,
    title: "Our Core Promise",
    desc: "100% transparent guidance, no deceptive marketing, zero fluff. We work alongside every candidate until they are confidently positioned and formally hired.",
    image: "https://images.unsplash.com/photo-1521791136064-7986c2920216?w=600&auto=format&fit=crop&q=80",
  },
];

export default function AboutPage() {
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
            About HireNex IT Solutions
          </div>

          {/* Heading */}
          <h1 className="font-heading text-3xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-[1.15] tracking-tight max-w-4xl mx-auto mb-6">
            Empowering Tech Careers & <br className="hidden sm:block" />
            <span className="text-shimmer">Connecting Global IT Talent</span>
          </h1>

          {/* Subtitle */}
          <p className="text-base sm:text-lg text-gray-300 max-w-3xl mx-auto leading-relaxed mb-10">
            We are a dedicated team of active senior engineers, HR strategists, and career mentors on a mission to transform motivated learners into highly-paid IT professionals.
          </p>

          {/* Trust Metrics Ribbon */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-4xl mx-auto">
            <div className="glass rounded-2xl p-4 border border-white/10 text-center">
              <p className="text-2xl font-black text-cyan-400 font-heading">500+</p>
              <p className="text-xs text-gray-300 font-medium mt-0.5">Placed Candidates</p>
            </div>
            <div className="glass rounded-2xl p-4 border border-white/10 text-center">
              <p className="text-2xl font-black text-cyan-400 font-heading">200+</p>
              <p className="text-xs text-gray-300 font-medium mt-0.5">Corporate Partners</p>
            </div>
            <div className="glass rounded-2xl p-4 border border-white/10 text-center">
              <p className="text-2xl font-black text-cyan-400 font-heading">95%</p>
              <p className="text-xs text-gray-300 font-medium mt-0.5">Interview Success</p>
            </div>
            <div className="glass rounded-2xl p-4 border border-white/10 text-center">
              <p className="text-2xl font-black text-cyan-300 font-heading">150+</p>
              <p className="text-xs text-gray-300 font-medium mt-0.5">Senior Tech Mentors</p>
            </div>
          </div>
        </div>
      </section>

      {/* ─── 2. Our Story Split Section (Rich Photography) ─── */}
      <section className="py-20 sm:py-28 bg-white border-b border-gray-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            {/* Left Story Image Showcase */}
            <div className="lg:col-span-6 relative">
              <div className="relative h-80 sm:h-[480px] w-full rounded-3xl overflow-hidden shadow-2xl border-4 border-white bg-gray-100 group">
                <Image
                  src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1000&auto=format&fit=crop&q=80"
                  alt="HireNex IT Team Collaborating"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                  sizes="(max-width: 768px) 100vw, 50vw"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-950/70 via-transparent to-transparent" />

                {/* Floating Bottom Card */}
                <div className="absolute bottom-4 left-4 right-4 p-4 rounded-2xl bg-white/95 backdrop-blur border border-white/40 shadow-lg flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-blue-100 text-blue-700 flex items-center justify-center font-bold">
                      <Building2 className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-navy-900">HireNex IT Headquarters</p>
                      <p className="text-[10px] text-gray-500">Trusted by IT aspirants nationwide</p>
                    </div>
                  </div>
                  <span className="px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-bold">
                    Est. 2021
                  </span>
                </div>
              </div>
            </div>

            {/* Right Story Content */}
            <div className="lg:col-span-6 space-y-6">
              <div>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-100 text-blue-800 text-xs font-bold uppercase tracking-wider">
                  <Heart className="w-3.5 h-3.5" /> Our Journey
                </span>
                <h2 className="font-heading text-2xl sm:text-4xl font-bold text-navy-900 mt-2.5 leading-tight">
                  Bridging the Distance Between Ambition & High-Growth Tech Jobs
                </h2>
              </div>

              <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                HireNex IT Solutions was established with a singular conviction: <span className="font-semibold text-navy-900">academic credentials shouldn&apos;t limit career potential.</span> Too many talented graduates and career switchers struggle not because they lack intellect, but because traditional education fails to teach current industry tools and interview tactics.
              </p>

              <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                We started as a close-knit group of senior software engineers mentoring students over weekends. Today, we have evolved into a full-scale IT workforce partner with over 500+ successful career placements in leading global tech companies.
              </p>

              <div className="grid sm:grid-cols-2 gap-4 pt-2">
                <div className="p-4 rounded-2xl bg-gray-50 border border-gray-200 flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-cyan-600 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-xs sm:text-sm font-bold text-navy-900">
                      Real Engineering Lead Instructors
                    </h4>
                    <p className="text-[11px] text-gray-600 mt-0.5">
                      Mentors actively code at Fortune 500 tech firms.
                    </p>
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-gray-50 border border-gray-200 flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-cyan-600 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-xs sm:text-sm font-bold text-navy-900">
                      Direct Corporate HR Pipeline
                    </h4>
                    <p className="text-[11px] text-gray-600 mt-0.5">
                      Exclusive corporate tie-ups for faster hiring.
                    </p>
                  </div>
                </div>
              </div>

              <div className="pt-2 flex items-center gap-4">
                <GradientButton href="/contact" size="md">
                  Join Our Talent Network <ArrowRight className="w-4 h-4" />
                </GradientButton>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── 3. Photo Gallery: Behind the Scenes ─── */}
      <section className="py-20 bg-gray-50 border-b border-gray-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-100 text-blue-800 text-xs font-bold uppercase tracking-wider">
              <Users className="w-3.5 h-3.5" /> Life at HireNex
            </span>
            <h2 className="font-heading text-2xl sm:text-4xl font-bold text-navy-900 mt-2.5">
              How We Help You Succeed Every Step of the Way
            </h2>
            <p className="text-gray-600 mt-2 text-xs sm:text-sm">
              Take a look inside our interactive training sessions, mock interview rooms, and corporate placement network.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {CULTURE_GALLERY.map((item, i) => (
              <div
                key={i}
                className="group rounded-3xl bg-white border border-gray-200 overflow-hidden shadow-sm hover:shadow-xl hover:border-blue-400 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="relative h-48 w-full overflow-hidden bg-gray-100">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                      sizes="(max-width: 768px) 100vw, 25vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-navy-950/70 via-transparent to-transparent" />
                    <span className="absolute top-3 left-3 px-2.5 py-0.5 rounded-full bg-white/90 backdrop-blur-md text-[10px] font-bold text-blue-800 shadow-sm">
                      {item.badge}
                    </span>
                  </div>

                  <div className="p-5">
                    <h3 className="text-sm font-heading font-bold text-navy-900 group-hover:text-blue-700 transition-colors mb-1.5">
                      {item.title}
                    </h3>
                    <p className="text-xs text-gray-600 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── 4. Mission, Vision & Core Values (Visual Cards) ─── */}
      <section className="py-20 bg-white border-b border-gray-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-100 text-blue-800 text-xs font-bold uppercase tracking-wider">
              <Target className="w-3.5 h-3.5" /> Guiding Principles
            </span>
            <h2 className="font-heading text-2xl sm:text-4xl font-bold text-navy-900 mt-2.5">
              Built on Transparency, Quality & Student Success
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {PILLARS.map((pillar, i) => (
              <div
                key={i}
                className="rounded-3xl bg-gray-50 border border-gray-200 overflow-hidden hover:bg-white hover:border-blue-300 hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
              >
                <div className="relative h-44 w-full overflow-hidden bg-gray-100">
                  <Image
                    src={pillar.image}
                    alt={pillar.title}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-navy-950/30" />
                  <div className="absolute bottom-3 left-4 p-2.5 rounded-2xl bg-white text-blue-700 shadow-md">
                    {pillar.icon}
                  </div>
                </div>

                <div className="p-6">
                  <h3 className="text-base font-heading font-bold text-navy-900 mb-2">
                    {pillar.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                    {pillar.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── 5. Expert Mentors & Leadership ─── */}
      <section className="py-20 bg-gray-50 border-b border-gray-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-100 text-blue-800 text-xs font-bold uppercase tracking-wider">
              <GraduationCap className="w-3.5 h-3.5" /> Leadership & Faculty
            </span>
            <h2 className="font-heading text-2xl sm:text-4xl font-bold text-navy-900 mt-2.5">
              Learn Directly from Senior Tech Practitioners
            </h2>
            <p className="text-gray-600 mt-2 text-xs sm:text-sm">
              Our mentors have led engineering and recruitment teams across world-renowned enterprises.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {MENTORS.map((m, i) => (
              <div
                key={i}
                className="group rounded-3xl bg-white border border-gray-200 overflow-hidden shadow-sm hover:shadow-xl hover:border-blue-400 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="relative h-60 w-full overflow-hidden bg-gray-100">
                    <Image
                      src={m.image}
                      alt={m.name}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                      sizes="(max-width: 768px) 100vw, 25vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-navy-950/80 via-transparent to-transparent" />
                    <div className="absolute bottom-3 left-3 right-3 text-white">
                      <span className="px-2 py-0.5 rounded bg-blue-600 text-[10px] font-bold inline-block mb-1">
                        {m.exCompany}
                      </span>
                      <h4 className="font-heading text-base font-bold leading-tight">
                        {m.name}
                      </h4>
                    </div>
                  </div>

                  <div className="p-4 space-y-2">
                    <p className="text-xs font-bold text-blue-700">{m.role}</p>
                    <p className="text-[11px] text-gray-500 font-medium">{m.experience}</p>
                    <p className="text-xs text-gray-600 leading-relaxed pt-2 border-t border-gray-100">
                      <span className="font-bold text-navy-900">Expertise:</span> {m.specialty}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── 6. Corporate Placement Network ─── */}
      <section className="py-20 bg-white border-b border-gray-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-100 text-blue-800 text-xs font-bold uppercase tracking-wider mb-4">
            <Handshake className="w-3.5 h-3.5" /> Hiring Ecosystem
          </span>
          <h2 className="font-heading text-2xl sm:text-4xl font-bold text-navy-900 mb-4">
            Where Our Students Work
          </h2>
          <p className="text-gray-600 text-xs sm:text-sm max-w-2xl mx-auto mb-10">
            Our graduates have joined multinational corporations, high-growth startups, and consulting firms across India and abroad.
          </p>

          {/* Hiring Partner Badges */}
          <div className="flex flex-wrap items-center justify-center gap-3 max-w-4xl mx-auto">
            {[
              "Advent Health",
              "CVS Health",
              "Optimus",
              "Tesla",
              "Amazon",
              "Google",
              "Microsoft",
              "Meta",
              "Bank Of America",
              "GPC",
              "Infosys",
              "Vertex One",
              "Geico",
              "IBM",
              "Intel",
              "Samsung",
              "PWC",
              "All Fortune 500 Companies",
            ].map((company, i) => (
              <div
                key={i}
                className="px-5 py-3 rounded-2xl bg-gray-50 border border-gray-200 text-xs sm:text-sm font-bold text-navy-900 hover:border-blue-300 hover:bg-blue-50/40 transition-colors shadow-xs"
              >
                {company}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── 7. High-Impact Bottom CTA Banner ─── */}
      <section className="py-20 bg-gradient-to-r from-blue-800 via-blue-700 to-cyan-600 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl pointer-events-none" />
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center space-y-5 relative z-10">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 backdrop-blur-md text-white text-xs font-bold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" /> Let&apos;s Build Your Tech Career
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-tight">
            Ready to Take the Next Step in Your Career?
          </h2>
          <p className="text-sm sm:text-base text-blue-100 max-w-xl mx-auto leading-relaxed">
            Schedule a free 1-on-1 counseling session with our senior career strategists. We evaluate your background and map out your path to high-paying tech placements.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 pt-3">
            <GradientButton
              href="/contact"
              size="lg"
              className="!bg-white !text-blue-900 hover:!bg-gray-100 !shadow-2xl font-bold"
            >
              Book Free Career Consultation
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
