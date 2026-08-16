"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { SectionHeading } from "@/components/section-heading";
import { GradientButton } from "@/components/gradient-button";
import { PixelParticles } from "@/components/pixel-particles";
import { TRAINING_PROGRAMS, BRAND } from "@/lib/constants";
import {
  BarChart3,
  LineChart,
  Microscope,
  Bot,
  Coffee,
  Code2,
  Laptop,
  ClipboardList,
  ArrowRight,
  Sparkles,
  Clock,
  CheckCircle2,
  GraduationCap,
  ShieldCheck,
  Briefcase,
  Users,
  Zap,
  Star,
  PhoneCall,
  MessageCircle,
  HelpCircle,
  TrendingUp,
  Award,
  Layers,
  Calendar,
  BookOpen,
} from "lucide-react";
import Link from "next/link";
import Image from "next/image";

const iconMap: Record<string, React.ReactNode> = {
  BarChart3: <BarChart3 className="w-5 h-5 text-blue-700" />,
  LineChart: <LineChart className="w-5 h-5 text-blue-700" />,
  Microscope: <Microscope className="w-5 h-5 text-blue-700" />,
  Bot: <Bot className="w-5 h-5 text-blue-700" />,
  Coffee: <Coffee className="w-5 h-5 text-blue-700" />,
  Code2: <Code2 className="w-5 h-5 text-blue-700" />,
  Laptop: <Laptop className="w-5 h-5 text-blue-700" />,
  ClipboardList: <ClipboardList className="w-5 h-5 text-blue-700" />,
};

const CATEGORIES = [
  { id: "all", label: "All Programs" },
  { id: "Data & AI", label: "Data & AI" },
  { id: "Software & Cloud", label: "Software & Cloud" },
  { id: "Management & Analysis", label: "Management & Non-Coding" },
] as const;

const TRAINING_GUARANTEES = [
  {
    icon: <Users className="w-6 h-6 text-blue-700" />,
    title: "1-on-1 Senior Tech Mentors",
    desc: "Classes led by active software engineers from top IT firms with live doubt resolution.",
    metric: "Small Batches (15)",
  },
  {
    icon: <Briefcase className="w-6 h-6 text-blue-700" />,
    title: "Real Production Capstones",
    desc: "Build 4+ industry projects with clean GitHub commits and live cloud deployments.",
    metric: "4+ Projects",
  },
  {
    icon: <ShieldCheck className="w-6 h-6 text-blue-700" />,
    title: "Rigorous Mock Interview Drills",
    desc: "Simulate actual company technical & HR rounds with personalized feedback scorecards.",
    metric: "100% Mock Ready",
  },
  {
    icon: <Zap className="w-6 h-6 text-blue-700" />,
    title: "Direct Placement Fast-Track",
    desc: "Direct profile forwarding to 200+ partner companies for priority interview scheduling.",
    metric: "95% Placed",
  },
];

const SUCCESS_STORIES = [
  {
    name: "Rahul Sharma",
    role: "Junior Data Analyst",
    company: "Cognizant",
    salary: "6.5 LPA",
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&auto=format&fit=crop&q=80",
    quote:
      "Coming from a mechanical background, I had zero coding knowledge. The mentors taught Python & SQL step-by-step. Placed at Cognizant in 4 weeks!",
    course: "Data Analyst Track",
  },
  {
    name: "Pooja Verma",
    role: "Business Analyst",
    company: "Deloitte",
    salary: "8.2 LPA",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=200&auto=format&fit=crop&q=80",
    quote:
      "The practical Agile and JIRA case studies gave me real confidence. Interviewers were impressed with my portfolio projects.",
    course: "Business Analyst Track",
  },
  {
    name: "Deepak Soni",
    role: "Full Stack Developer",
    company: "HCL Tech",
    salary: "7.8 LPA",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&auto=format&fit=crop&q=80",
    quote:
      "React and Node JS training was 100% hands-on. Building real full-stack web applications made passing technical rounds easy.",
    course: "Software Developer Track",
  },
];

const FAQS = [
  {
    q: "Do I need prior coding knowledge before joining?",
    a: "No! All our courses start from absolute zero basics. Concepts are explained in simple, easy-to-understand language with plenty of practical examples.",
  },
  {
    q: "What if I miss a live class due to college or work?",
    a: "Every live session is recorded in high definition and uploaded to your student portal within 2 hours with lifetime access, code files, and notes.",
  },
  {
    q: "What are the batch timings?",
    a: "We offer flexible weekday evening batches (8 PM - 9:30 PM) and weekend-only intensive batches (Saturday & Sunday) to suit working professionals and college students.",
  },
  {
    q: "How does the placement support work after course completion?",
    a: "Once you finish your capstone projects, our placement team builds your ATS resume, conducts 1-on-1 mock interviews, and forwards your profile directly to our 200+ partner companies.",
  },
];

export default function TrainingPage() {
  const [activeCategory, setActiveCategory] = useState<string>("all");

  const filteredPrograms =
    activeCategory === "all"
      ? TRAINING_PROGRAMS
      : TRAINING_PROGRAMS.filter((p) => p.category === activeCategory);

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
            Live Online Batches • 100% Placement Track
          </div>

          {/* Heading */}
          <h1 className="font-heading text-3xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-[1.15] tracking-tight max-w-4xl mx-auto mb-6">
            Learn In-Demand IT Skills & <br className="hidden sm:block" />
            <span className="text-shimmer">Launch Your Career in Top Companies</span>
          </h1>

          {/* Subtitle */}
          <p className="text-base sm:text-lg text-gray-300 max-w-3xl mx-auto leading-relaxed mb-10">
            Step-by-step live interactive training designed by active senior software engineers. Build real portfolio projects, practice mock interviews, and get placed with competitive salary packages.
          </p>

          {/* Quick Training Highlights Ribbon */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-4xl mx-auto">
            <div className="glass rounded-2xl p-4 border border-white/10 text-center">
              <p className="text-2xl font-black text-cyan-400 font-heading">8-12 Weeks</p>
              <p className="text-xs text-gray-300 font-medium mt-0.5">Course Duration</p>
            </div>
            <div className="glass rounded-2xl p-4 border border-white/10 text-center">
              <p className="text-2xl font-black text-cyan-400 font-heading">4+ Projects</p>
              <p className="text-xs text-gray-300 font-medium mt-0.5">Real Portfolio Capstones</p>
            </div>
            <div className="glass rounded-2xl p-4 border border-white/10 text-center">
              <p className="text-2xl font-black text-cyan-400 font-heading">Max 15</p>
              <p className="text-xs text-gray-300 font-medium mt-0.5">Students Per Batch</p>
            </div>
            <div className="glass rounded-2xl p-4 border border-white/10 text-center">
              <p className="text-2xl font-black text-cyan-300 font-heading">100% Free</p>
              <p className="text-xs text-gray-300 font-medium mt-0.5">Demo Class Available</p>
            </div>
          </div>
        </div>
      </section>

      {/* ─── 2. 4 Value Pillars Bar ─── */}
      <section className="py-12 bg-white border-b border-gray-200/80">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {TRAINING_GUARANTEES.map((h, i) => (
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

      {/* ─── 3. Interactive Category Filter & Course Cards ─── */}
      <section className="py-20 bg-gray-50 border-b border-gray-200" id="tracks">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Section Heading */}
          <div className="text-center max-w-3xl mx-auto mb-10">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-100 text-blue-800 text-xs font-bold uppercase tracking-wider">
              <Layers className="w-3.5 h-3.5" /> Industry Career Tracks
            </span>
            <h2 className="font-heading text-2xl sm:text-4xl font-bold text-navy-900 mt-2.5">
              Explore Our In-Demand IT Training Courses
            </h2>
            <p className="text-gray-600 mt-2 text-xs sm:text-sm">
              Select your domain of interest or click any course card to explore the full syllabus, live tools, and job roles you can apply for.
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

          {/* 8 Course Cards Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <AnimatePresence mode="popLayout">
              {filteredPrograms.map((program) => (
                <motion.div
                  key={program.slug}
                  layout
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.25 }}
                  className="group rounded-3xl bg-white border border-gray-200/90 overflow-hidden shadow-sm hover:shadow-2xl hover:border-blue-400/80 transition-all duration-300 flex flex-col justify-between"
                >
                  {/* Image & Header */}
                  <div>
                    <div className="relative h-48 w-full overflow-hidden bg-gray-100">
                      <Image
                        src={program.image}
                        alt={program.title}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                        sizes="(max-width: 768px) 100vw, 25vw"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-navy-950/75 via-transparent to-transparent" />

                      {/* Top Badges */}
                      <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between">
                        <span className="p-2 rounded-xl bg-white/95 backdrop-blur-md text-blue-700 shadow-md">
                          {iconMap[program.icon]}
                        </span>
                        {program.tag && (
                          <span className="px-2.5 py-0.5 rounded-full bg-blue-600 text-white text-[10px] font-bold shadow-md flex items-center gap-1">
                            <Sparkles className="w-3 h-3" /> {program.tag}
                          </span>
                        )}
                      </div>

                      {/* Title on Image */}
                      <div className="absolute bottom-3 left-3.5 right-3.5 text-white">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-cyan-300 block mb-0.5">
                          {program.category}
                        </span>
                        <h3 className="font-heading text-base font-bold leading-snug drop-shadow-sm">
                          {program.title}
                        </h3>
                      </div>
                    </div>

                    {/* Content */}
                    <div className="p-5">
                      <div className="flex items-center gap-2 text-xs text-gray-500 mb-3">
                        <Clock className="w-3.5 h-3.5 text-cyan-600" />
                        <span className="font-medium">{program.duration || "8-12 Weeks"} • Live Online</span>
                      </div>

                      <p className="text-xs text-gray-600 line-clamp-2 leading-relaxed mb-4">
                        {program.description}
                      </p>

                      {/* Skill Tags */}
                      {program.skills && (
                        <div className="space-y-1.5 pt-3 border-t border-gray-100">
                          <p className="text-[10px] font-bold uppercase text-gray-400 tracking-wider">
                            Tools & Skills:
                          </p>
                          <div className="flex flex-wrap gap-1">
                            {program.skills.map((skill) => (
                              <span
                                key={skill}
                                className="px-2 py-0.5 rounded-md bg-gray-50 border border-gray-200 text-[10px] font-mono text-navy-900"
                              >
                                {skill}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Actions Footer */}
                  <div className="p-5 pt-0">
                    <GradientButton
                      href={`/training/${program.slug}`}
                      size="sm"
                      className="w-full justify-center"
                    >
                      View Syllabus & Fees <ArrowRight className="w-3.5 h-3.5" />
                    </GradientButton>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* ─── 4. Why Train with Hire Nex IT Solutions ─── */}
      <section className="py-20 bg-white border-b border-gray-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            {/* Left Photo Showcase */}
            <div className="lg:col-span-5 relative">
              <div className="relative h-80 sm:h-[420px] w-full rounded-3xl overflow-hidden shadow-2xl border-4 border-white bg-gray-100 group">
                <Image
                  src="https://images.unsplash.com/photo-1531482615713-2afd69097998?w=1000&auto=format&fit=crop&q=80"
                  alt="Students learning IT skills together"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                  sizes="(max-width: 768px) 100vw, 40vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-950/70 via-transparent to-transparent" />

                {/* Floating Bottom Card */}
                <div className="absolute bottom-4 left-4 right-4 p-4 rounded-2xl bg-white/95 backdrop-blur border border-white/40 shadow-lg flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-blue-100 text-blue-700 flex items-center justify-center font-bold">
                      <Award className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-navy-900">Verified IT Curriculum</p>
                      <p className="text-[10px] text-gray-500">Updated for 2026 Hiring Needs</p>
                    </div>
                  </div>
                  <span className="px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-bold">
                    96% Pass
                  </span>
                </div>
              </div>
            </div>

            {/* Right Value Points */}
            <div className="lg:col-span-7 space-y-6">
              <div>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-100 text-blue-800 text-xs font-bold uppercase tracking-wider">
                  <Zap className="w-3.5 h-3.5" /> Practical Edge
                </span>
                <h2 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-bold text-navy-900 mt-2.5 leading-tight">
                  How Our Training Guarantees Placement
                </h2>
                <p className="text-sm sm:text-base text-gray-600 leading-relaxed mt-3">
                  Unlike theoretical college courses or lonely recorded tutorials, we combine live engineering mentorship, production-grade project labs, and dedicated placement managers.
                </p>
              </div>

              <div className="grid sm:grid-cols-2 gap-4 pt-2">
                {[
                  {
                    title: "Live Interactive Coding",
                    desc: "Daily screen-sharing labs with real-time feedback from working engineers.",
                  },
                  {
                    title: "Real Company Datasets",
                    desc: "Work with authentic corporate project workflows and database schemas.",
                  },
                  {
                    title: "Lifetime Class Access",
                    desc: "Rewatch HD recordings, lecture notes, and GitHub repos anytime.",
                  },
                  {
                    title: "Direct Placement Drives",
                    desc: "Direct candidate forwarding to 200+ partner companies upon completion.",
                  },
                ].map((item, i) => (
                  <div
                    key={i}
                    className="p-4 rounded-2xl bg-gray-50 border border-gray-200 flex items-start gap-3"
                  >
                    <CheckCircle2 className="w-5 h-5 text-cyan-600 shrink-0 mt-0.5" />
                    <div>
                      <h4 className="text-xs sm:text-sm font-bold text-navy-900">
                        {item.title}
                      </h4>
                      <p className="text-[11px] text-gray-600 mt-0.5 leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="pt-2">
                <GradientButton href="/contact" size="md">
                  Book a Free 1-on-1 Demo Session
                  <ArrowRight className="w-4 h-4" />
                </GradientButton>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── 5. Real Student Success Stories ─── */}
      <section className="py-20 bg-gray-50 border-b border-gray-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-100 text-blue-800 text-xs font-bold uppercase tracking-wider">
              <Award className="w-3.5 h-3.5" /> Student Achievements
            </span>
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-navy-900 mt-2">
              From Zero Coding to High-Paying Tech Jobs
            </h2>
            <p className="text-gray-600 mt-1.5 text-xs sm:text-sm">
              Read how students and career switchers launched their software careers with Hire Nex.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {SUCCESS_STORIES.map((story, i) => (
              <div
                key={i}
                className="p-6 rounded-3xl bg-white border border-gray-200 shadow-sm hover:shadow-xl hover:border-blue-300 transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-1 text-amber-400">
                      {[...Array(5)].map((_, sIdx) => (
                        <Star key={sIdx} className="w-4 h-4 fill-amber-400" />
                      ))}
                      <span className="text-xs text-gray-500 font-semibold ml-1.5">5.0</span>
                    </div>
                    <span className="px-2 py-0.5 rounded-full bg-blue-50 text-blue-700 text-[10px] font-bold">
                      {story.course}
                    </span>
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
                      {story.salary} Starting
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── 6. FAQs & Advisor Booking Widget ─── */}
      <section className="py-20 bg-white border-b border-gray-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-10 items-start">
            {/* FAQs */}
            <div className="lg:col-span-7">
              <div className="mb-8">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-700 uppercase tracking-wider">
                  <HelpCircle className="w-4 h-4" /> Got Questions?
                </span>
                <h2 className="font-heading text-2xl sm:text-3xl font-bold text-navy-900 mt-2">
                  Frequently Asked Questions
                </h2>
                <p className="text-gray-600 text-xs sm:text-sm mt-1">
                  Everything you need to know about our batches, fees, and curriculum.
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

            {/* Advisor Consultation Card */}
            <div className="lg:col-span-5 sticky top-28">
              <div className="p-6 sm:p-8 rounded-3xl bg-gray-50 border-2 border-blue-200/90 shadow-xl text-center">
                <div className="relative w-16 h-16 rounded-full overflow-hidden mx-auto mb-4 border-2 border-blue-600 shadow-md">
                  <Image
                    src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=200&auto=format&fit=crop&q=80"
                    alt="Senior Tech Counselor"
                    fill
                    className="object-cover"
                  />
                </div>
                <h3 className="text-lg font-heading font-bold text-navy-900">
                  Not Sure Which Course to Pick?
                </h3>
                <p className="text-xs text-gray-600 mt-1.5 mb-6 max-w-sm mx-auto">
                  Talk to our senior counselor for a free 15-minute roadmap consultation based on your education.
                </p>

                <div className="space-y-3">
                  <GradientButton href="/contact" size="md" className="w-full justify-center">
                    <Calendar className="w-4 h-4" /> Book Free Demo Class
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

      {/* ─── 7. Bottom CTA Banner ─── */}
      <section className="py-20 bg-gradient-to-r from-blue-800 via-blue-700 to-cyan-600 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl pointer-events-none" />
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center space-y-5 relative z-10">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 backdrop-blur-md text-white text-xs font-bold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" /> Next Batch Starts This Monday
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-tight">
            Ready to Begin Your IT Learning Journey?
          </h2>
          <p className="text-sm sm:text-base text-blue-100 max-w-xl mx-auto leading-relaxed">
            Reserve your seat in our upcoming cohort with zero upfront risk. Talk to our counselor for batch timings and course curriculum.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 pt-3">
            <GradientButton
              href="/contact"
              size="lg"
              className="!bg-white !text-blue-900 hover:!bg-gray-100 !shadow-2xl font-bold"
            >
              Enroll in Next Batch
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
