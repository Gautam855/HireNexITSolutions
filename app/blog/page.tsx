"use client";

import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { PixelParticles } from "@/components/pixel-particles";
import { GradientButton } from "@/components/gradient-button";
import { BLOG_POSTS_DATA, BlogPost } from "@/lib/blog-data";
import { BRAND } from "@/lib/constants";
import {
  ArrowRight,
  Clock,
  Search,
  Sparkles,
  BookOpen,
  Calendar,
  User,
  Tag,
  MessageCircle,
  PhoneCall,
  Layers,
  CheckCircle2,
  TrendingUp,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const CATEGORIES = [
  "All",
  "Career Guide",
  "Interview Prep",
  "Tech Skills",
  "Resume & LinkedIn",
] as const;

export default function BlogPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  const filteredPosts = useMemo(() => {
    return BLOG_POSTS_DATA.filter((post) => {
      const matchesCategory =
        selectedCategory === "All" || post.category === selectedCategory;
      const matchesSearch =
        post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        post.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
        post.tags.some((tag) =>
          tag.toLowerCase().includes(searchQuery.toLowerCase())
        );
      return matchesCategory && matchesSearch;
    });
  }, [searchQuery, selectedCategory]);

  const featuredPost = BLOG_POSTS_DATA.find((p) => p.featured) || BLOG_POSTS_DATA[0];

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
            Insights, Blueprints & Career Playbooks
          </div>

          {/* Heading */}
          <h1 className="font-heading text-3xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-[1.15] tracking-tight max-w-4xl mx-auto mb-6">
            The Hire Nex <span className="text-shimmer">Tech Career Blog</span>
          </h1>

          {/* Subtitle */}
          <p className="text-base sm:text-lg text-gray-300 max-w-2xl mx-auto leading-relaxed mb-8">
            Battle-tested strategies on IT skill learning, ATS resume optimization, coding interview clearance, and landing high-paying tech offers.
          </p>

          {/* Search Bar */}
          <div className="max-w-xl mx-auto relative">
            <div className="relative flex items-center">
              <Search className="absolute left-4 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search articles by topic, skill, or keyword (e.g. Data Analyst, Resume, Interview)..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-3.5 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 text-white placeholder-gray-400 text-sm focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:border-transparent transition-all shadow-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ─── 2. Featured Story Banner ─── */}
      {featuredPost && selectedCategory === "All" && !searchQuery && (
        <section className="py-12 bg-white border-b border-gray-200">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-4">
              <span className="text-xs font-bold uppercase tracking-wider text-blue-700">
                ⭐ Featured Deep-Dive
              </span>
            </div>

            <div className="group relative rounded-3xl bg-gray-50 border border-gray-200 overflow-hidden shadow-sm hover:shadow-2xl hover:border-blue-400 transition-all duration-300 grid lg:grid-cols-12 gap-8 items-center">
              {/* Photo Showcase */}
              <div className="lg:col-span-6 relative h-64 sm:h-96 w-full overflow-hidden bg-gray-100">
                <Image
                  src={featuredPost.coverImage}
                  alt={featuredPost.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                  priority
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-950/60 via-transparent to-transparent" />
                <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-blue-600 text-white text-xs font-bold shadow-md">
                  {featuredPost.category}
                </span>
              </div>

              {/* Story Content */}
              <div className="lg:col-span-6 p-6 lg:pr-10 space-y-4">
                <div className="flex items-center gap-3 text-xs text-gray-500">
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5 text-blue-600" />
                    {featuredPost.date}
                  </span>
                  <span>•</span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-cyan-600" />
                    {featuredPost.readTime}
                  </span>
                </div>

                <Link href={`/blog/${featuredPost.slug}`}>
                  <h2 className="font-heading text-xl sm:text-2xl lg:text-3xl font-bold text-navy-900 group-hover:text-blue-700 transition-colors leading-snug">
                    {featuredPost.title}
                  </h2>
                </Link>

                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed line-clamp-3">
                  {featuredPost.excerpt}
                </p>

                {/* Author Details */}
                <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                  <div className="flex items-center gap-3">
                    <div className="relative w-10 h-10 rounded-full overflow-hidden border border-blue-200">
                      <Image
                        src={featuredPost.author.avatar}
                        alt={featuredPost.author.name}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-navy-900">
                        {featuredPost.author.name}
                      </p>
                      <p className="text-[10px] text-gray-500">
                        {featuredPost.author.role}
                      </p>
                    </div>
                  </div>

                  <GradientButton href={`/blog/${featuredPost.slug}`} size="sm">
                    Read Article <ArrowRight className="w-3.5 h-3.5" />
                  </GradientButton>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ─── 3. Category Filter Tabs & Article Grid ─── */}
      <section className="py-16 bg-gray-50 border-b border-gray-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Category Tabs */}
          <div className="flex items-center justify-center gap-2 overflow-x-auto pb-4 scrollbar-none mb-12">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-full text-xs font-bold transition-all shrink-0 cursor-pointer shadow-xs ${
                  selectedCategory === cat
                    ? "bg-blue-700 text-white shadow-md shadow-blue-700/20 scale-105"
                    : "bg-white text-navy-900 border border-gray-200 hover:border-blue-300 hover:bg-blue-50/50"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Grid of Articles */}
          {filteredPosts.length > 0 ? (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
              <AnimatePresence mode="popLayout">
                {filteredPosts.map((post) => (
                  <motion.article
                    key={post.id}
                    layout
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.25 }}
                    className="group rounded-3xl bg-white border border-gray-200 overflow-hidden shadow-sm hover:shadow-xl hover:border-blue-400 transition-all duration-300 flex flex-col justify-between"
                  >
                    <div>
                      {/* Thumbnail */}
                      <div className="relative h-52 w-full overflow-hidden bg-gray-100">
                        <Image
                          src={post.coverImage}
                          alt={post.title}
                          fill
                          className="object-cover group-hover:scale-105 transition-transform duration-500"
                          sizes="(max-width: 768px) 100vw, 33vw"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-navy-950/70 via-transparent to-transparent" />
                        <span className="absolute top-3 left-3 px-2.5 py-0.5 rounded-full bg-white/90 backdrop-blur-md text-[10px] font-bold text-blue-800 shadow-sm">
                          {post.category}
                        </span>
                        <div className="absolute bottom-3 right-3 px-2 py-0.5 rounded bg-black/60 backdrop-blur text-white text-[10px] flex items-center gap-1 font-medium">
                          <Clock className="w-3 h-3 text-cyan-400" />
                          {post.readTime}
                        </div>
                      </div>

                      {/* Content */}
                      <div className="p-6 space-y-3">
                        <div className="flex items-center gap-2 text-[11px] text-gray-500">
                          <Calendar className="w-3.5 h-3.5 text-blue-600" />
                          <span>{post.date}</span>
                        </div>

                        <Link href={`/blog/${post.slug}`}>
                          <h3 className="font-heading text-base sm:text-lg font-bold text-navy-900 group-hover:text-blue-700 transition-colors line-clamp-2 leading-snug">
                            {post.title}
                          </h3>
                        </Link>

                        <p className="text-xs text-gray-600 line-clamp-3 leading-relaxed">
                          {post.excerpt}
                        </p>
                      </div>
                    </div>

                    {/* Footer */}
                    <div className="p-6 pt-0">
                      <div className="pt-4 border-t border-gray-100 flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <div className="relative w-7 h-7 rounded-full overflow-hidden bg-gray-200">
                            <Image
                              src={post.author.avatar}
                              alt={post.author.name}
                              fill
                              className="object-cover"
                            />
                          </div>
                          <span className="text-xs font-semibold text-gray-700">
                            {post.author.name}
                          </span>
                        </div>

                        <Link
                          href={`/blog/${post.slug}`}
                          className="text-xs font-bold text-blue-700 hover:text-blue-800 flex items-center gap-1 group/btn"
                        >
                          Read More
                          <ArrowRight className="w-3.5 h-3.5 group-hover/btn:translate-x-1 transition-transform" />
                        </Link>
                      </div>
                    </div>
                  </motion.article>
                ))}
              </AnimatePresence>
            </div>
          ) : (
            <div className="text-center py-16 bg-white rounded-3xl border border-gray-200 max-w-md mx-auto p-8">
              <Search className="w-10 h-10 text-gray-400 mx-auto mb-3" />
              <h4 className="text-base font-bold text-navy-900 mb-1">
                No matching articles found
              </h4>
              <p className="text-xs text-gray-500 mb-4">
                Try searching for other terms like &ldquo;Python&rdquo;, &ldquo;Resume&rdquo;, or &ldquo;Interview&rdquo;.
              </p>
              <button
                onClick={() => {
                  setSearchQuery("");
                  setSelectedCategory("All");
                }}
                className="px-4 py-2 rounded-xl bg-blue-700 text-white text-xs font-bold"
              >
                Reset Filters
              </button>
            </div>
          )}
        </div>
      </section>

      {/* ─── 4. Bottom CTA Banner ─── */}
      <section className="py-20 bg-gradient-to-r from-blue-800 via-blue-700 to-cyan-600 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl pointer-events-none" />
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center space-y-5 relative z-10">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 backdrop-blur-md text-white text-xs font-bold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" /> Career Consultation
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-tight">
            Need Personalized Career & Placement Guidance?
          </h2>
          <p className="text-sm sm:text-base text-blue-100 max-w-xl mx-auto leading-relaxed">
            Talk to our senior mentors directly on WhatsApp or book a 1-on-1 career evaluation call.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 pt-3">
            <GradientButton
              href="/contact"
              size="lg"
              className="!bg-white !text-blue-900 hover:!bg-gray-100 !shadow-2xl font-bold"
            >
              Book Free Career Call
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
