import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BLOG_POSTS_DATA, BlogPost } from "@/lib/blog-data";
import { BRAND } from "@/lib/constants";
import { GradientButton } from "@/components/gradient-button";
import { PixelParticles } from "@/components/pixel-particles";
import {
  Calendar,
  Clock,
  ChevronRight,
  Sparkles,
  CheckCircle2,
  Share2,
  ArrowRight,
  BookOpen,
  MessageCircle,
  PhoneCall,
  User,
  GraduationCap,
  Layers,
  Award,
  HelpCircle,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return BLOG_POSTS_DATA.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = BLOG_POSTS_DATA.find((p) => p.slug === slug);

  if (!post) {
    return {
      title: "Article Not Found | HireNex IT Solutions",
    };
  }

  return {
    title: `${post.title} | HireNex IT Solutions`,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      url: `/blog/${slug}`,
      images: [
        {
          url: post.coverImage,
          width: 1200,
          height: 630,
          alt: post.title,
        },
      ],
      type: "article",
      siteName: "HireNex IT Solutions",
      authors: [post.author.name],
    },
    twitter: {
      card: "summary_large_image",
      site: "@hirenex",
      title: post.title,
      description: post.excerpt,
      images: [post.coverImage],
    },
    alternates: {
      canonical: `/blog/${slug}`,
    },
  };
}

export default async function SingleBlogPage({ params }: PageProps) {
  const { slug } = await params;
  const post = BLOG_POSTS_DATA.find((p) => p.slug === slug);

  if (!post) {
    notFound();
  }

  const relatedPosts = BLOG_POSTS_DATA.filter((p) => p.slug !== slug).slice(0, 3);

  return (
    <div className="bg-white min-h-screen">
      {/* ─── 1. Hero Section (Dark Theme) ─── */}
      <section className="relative pt-32 pb-16 sm:pt-40 sm:pb-20 bg-navy-950 overflow-hidden">
        {/* Glow & Particles */}
        <div className="absolute inset-0 dot-grid-dark opacity-60" />
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] bg-gradient-to-tr from-blue-600/20 via-cyan-400/10 to-transparent blur-[120px] pointer-events-none" />
        <PixelParticles count={8} />

        <div className="relative z-10 mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs font-medium text-gray-400 mb-6">
            <Link href="/" className="hover:text-cyan-300 transition-colors">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-gray-500" />
            <Link href="/blog" className="hover:text-cyan-300 transition-colors">
              Blog
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-gray-500" />
            <span className="text-cyan-300 font-semibold truncate max-w-xs">{post.category}</span>
          </nav>

          {/* Metadata Badges */}
          <div className="flex flex-wrap items-center gap-3 mb-4">
            <span className="px-3 py-1 rounded-full glass border border-white/15 text-cyan-300 text-xs font-bold shadow-sm">
              {post.category}
            </span>
            <div className="flex items-center gap-2 text-xs text-gray-300">
              <span className="flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5 text-blue-400" />
                {post.date}
              </span>
              <span>•</span>
              <span className="flex items-center gap-1">
                <Clock className="w-3.5 h-3.5 text-cyan-400" />
                {post.readTime}
              </span>
            </div>
          </div>

          {/* Title */}
          <h1 className="font-heading text-2xl sm:text-4xl lg:text-5xl font-extrabold text-white leading-tight mb-4">
            {post.title}
          </h1>

          {/* Subtitle */}
          <p className="text-sm sm:text-base text-gray-300 leading-relaxed mb-8 max-w-3xl">
            {post.subtitle}
          </p>

          {/* Author info pill */}
          <div className="flex items-center gap-3 pt-4 border-t border-white/10">
            <div className="relative w-11 h-11 rounded-full overflow-hidden border-2 border-cyan-400 bg-gray-800 shrink-0">
              <Image
                src={post.author.avatar}
                alt={post.author.name}
                fill
                className="object-cover"
              />
            </div>
            <div>
              <p className="text-sm font-bold text-white font-heading">
                {post.author.name}
              </p>
              <p className="text-xs text-cyan-300">
                {post.author.role}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ─── 2. Featured Cover Image Showcase ─── */}
      <section className="relative -mt-8 sm:-mt-12 z-20 mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="relative h-64 sm:h-[450px] w-full rounded-3xl overflow-hidden shadow-2xl border-4 border-white bg-gray-900 group">
          <Image
            src={post.coverImage}
            alt={post.title}
            fill
            className="object-cover"
            priority
            sizes="(max-width: 1024px) 100vw, 1024px"
          />
        </div>
      </section>

      {/* ─── 3. Article Content + Sidebar Layout ─── */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-12 items-start">
            {/* Left Main Article (Col 8) */}
            <div className="lg:col-span-8 space-y-10">
              {/* Key Takeaways Box */}
              {post.keyTakeaways && post.keyTakeaways.length > 0 && (
                <div className="p-6 sm:p-7 rounded-3xl bg-blue-50/80 border border-blue-200/90 shadow-sm space-y-4">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-blue-800">
                    <Sparkles className="w-4 h-4 text-blue-700" />
                    Key Takeaways in this Guide
                  </div>
                  <div className="grid gap-2.5">
                    {post.keyTakeaways.map((takeaway, i) => (
                      <div key={i} className="flex items-start gap-2.5">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                        <p className="text-xs sm:text-sm text-navy-900 leading-relaxed font-medium">
                          {takeaway}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Excerpt Intro */}
              <p className="text-base sm:text-lg text-gray-700 leading-relaxed font-medium">
                {post.excerpt}
              </p>

              {/* In-Article Image 1 */}
              {post.inlineImage1 && (
                <div className="relative h-64 sm:h-80 w-full rounded-2xl overflow-hidden shadow-md border border-gray-200 my-6">
                  <Image
                    src={post.inlineImage1}
                    alt="Practical technical coaching"
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 60vw"
                  />
                </div>
              )}

              {/* Article Content Sections */}
              <div className="space-y-8">
                {post.contentSections.map((sec, i) => (
                  <div key={i} className="space-y-3.5">
                    <h2 className="font-heading text-xl sm:text-2xl font-bold text-navy-900 pt-2">
                      {sec.heading}
                    </h2>

                    {sec.subheading && (
                      <h3 className="text-sm sm:text-base font-semibold text-blue-700">
                        {sec.subheading}
                      </h3>
                    )}

                    {sec.paragraphs.map((p, pIdx) => (
                      <p key={pIdx} className="text-sm sm:text-base text-gray-600 leading-relaxed">
                        {p}
                      </p>
                    ))}

                    {sec.checklist && (
                      <div className="p-5 rounded-2xl bg-gray-50 border border-gray-200 space-y-2.5 my-4">
                        {sec.checklist.map((item, cIdx) => (
                          <div key={cIdx} className="flex items-start gap-2.5">
                            <span className="w-1.5 h-1.5 rounded-full bg-blue-700 mt-2 shrink-0" />
                            <span className="text-xs sm:text-sm text-gray-700 leading-relaxed">
                              {item}
                            </span>
                          </div>
                        ))}
                      </div>
                    )}

                    {sec.quote && (
                      <blockquote className="p-5 rounded-2xl bg-blue-50/60 border-l-4 border-blue-700 italic text-navy-900 text-sm sm:text-base font-medium my-4">
                        &ldquo;{sec.quote}&rdquo;
                      </blockquote>
                    )}
                  </div>
                ))}
              </div>

              {/* In-Article Image 2 */}
              {post.inlineImage2 && (
                <div className="relative h-64 sm:h-80 w-full rounded-2xl overflow-hidden shadow-md border border-gray-200 my-6">
                  <Image
                    src={post.inlineImage2}
                    alt="Interview preparation and placement"
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 60vw"
                  />
                </div>
              )}

              {/* Tags */}
              <div className="pt-6 border-t border-gray-200">
                <p className="text-xs font-bold uppercase text-gray-400 tracking-wider mb-2.5">
                  Tags & Topics:
                </p>
                <div className="flex flex-wrap gap-2">
                  {post.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 rounded-full bg-gray-100 text-navy-900 text-xs font-medium"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Author Bio Box */}
              <div className="p-6 rounded-3xl bg-gray-50 border border-gray-200 flex flex-col sm:flex-row items-center sm:items-start gap-4">
                <div className="relative w-16 h-16 rounded-full overflow-hidden border-2 border-blue-600 bg-gray-200 shrink-0">
                  <Image
                    src={post.author.avatar}
                    alt={post.author.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="text-center sm:text-left space-y-1">
                  <h4 className="font-heading text-base font-bold text-navy-900">
                    Written by {post.author.name}
                  </h4>
                  <p className="text-xs text-blue-700 font-medium">
                    {post.author.role}
                  </p>
                  <p className="text-xs text-gray-600 leading-relaxed pt-1">
                    {post.author.bio}
                  </p>
                </div>
              </div>
            </div>

            {/* Right Sticky Sidebar (Col 4) */}
            <div className="lg:col-span-4 space-y-6 sticky top-28">
              {/* Advisor Consultation Card */}
              <div className="p-6 rounded-3xl bg-gray-50 border-2 border-blue-200 shadow-lg text-center">
                <div className="relative w-14 h-14 rounded-full overflow-hidden mx-auto mb-3 border-2 border-blue-600">
                  <Image
                    src="https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=200&auto=format&fit=crop&q=80"
                    alt="Senior Tech Counselor"
                    fill
                    className="object-cover"
                  />
                </div>
                <h4 className="font-heading text-base font-bold text-navy-900">
                  Need Help with Your Career?
                </h4>
                <p className="text-xs text-gray-600 mt-1 mb-5">
                  Book a free 15-min diagnostic call with our senior mentors.
                </p>

                <div className="space-y-2.5">
                  <GradientButton href="/contact" size="sm" className="w-full justify-center">
                    <PhoneCall className="w-3.5 h-3.5" /> Book Free Career Call
                  </GradientButton>

                  <a
                    href={`https://wa.me/${BRAND.whatsapp.replace(/[^0-9]/g, "")}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-xs transition-colors"
                  >
                    <MessageCircle className="w-3.5 h-3.5" />
                    Chat on WhatsApp
                  </a>
                </div>
              </div>

              {/* Popular Training Programs */}
              <div className="p-6 rounded-3xl bg-white border border-gray-200 shadow-sm space-y-4">
                <h4 className="font-heading text-sm font-bold text-navy-900 flex items-center gap-1.5">
                  <GraduationCap className="w-4 h-4 text-blue-700" />
                  Popular Training Tracks
                </h4>

                <div className="space-y-3">
                  {[
                    { title: "Data Analyst Track", slug: "data-analyst", duration: "4 Weeks" },
                    { title: "Business Analyst Track", slug: "business-analyst", duration: "4 Weeks" },
                    { title: "Software Developer Track", slug: "software-developer", duration: "4 Weeks" },
                  ].map((track) => (
                    <Link
                      key={track.slug}
                      href={`/training/${track.slug}`}
                      className="group block p-3 rounded-xl bg-gray-50 hover:bg-blue-50 border border-gray-100 transition-colors"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-navy-900 group-hover:text-blue-700">
                          {track.title}
                        </span>
                        <ArrowRight className="w-3 h-3 text-blue-700 group-hover:translate-x-1 transition-transform" />
                      </div>
                      <span className="text-[10px] text-gray-500">{track.duration} • Live Online</span>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── 4. Related Articles Grid ─── */}
      <section className="py-16 bg-gray-50 border-t border-gray-200">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-xl mx-auto mb-10">
            <span className="text-xs font-bold uppercase tracking-wider text-blue-700">
              Continue Reading
            </span>
            <h3 className="font-heading text-xl sm:text-2xl font-bold text-navy-900 mt-1">
              Related Articles & Playbooks
            </h3>
          </div>

          <div className="grid sm:grid-cols-3 gap-6">
            {relatedPosts.map((rel) => (
              <div
                key={rel.id}
                className="group rounded-3xl bg-white border border-gray-200 overflow-hidden shadow-xs hover:shadow-xl hover:border-blue-400 transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="relative h-40 w-full overflow-hidden bg-gray-100">
                    <Image
                      src={rel.coverImage}
                      alt={rel.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                      sizes="(max-width: 768px) 100vw, 33vw"
                    />
                    <span className="absolute top-3 left-3 px-2 py-0.5 rounded bg-blue-600 text-white text-[10px] font-bold">
                      {rel.category}
                    </span>
                  </div>

                  <div className="p-4 space-y-2">
                    <Link href={`/blog/${rel.slug}`}>
                      <h4 className="font-heading text-sm font-bold text-navy-900 group-hover:text-blue-700 transition-colors line-clamp-2">
                        {rel.title}
                      </h4>
                    </Link>
                    <p className="text-xs text-gray-500 line-clamp-2">
                      {rel.excerpt}
                    </p>
                  </div>
                </div>

                <div className="p-4 pt-0">
                  <Link
                    href={`/blog/${rel.slug}`}
                    className="text-xs font-bold text-blue-700 flex items-center gap-1 group/btn"
                  >
                    Read Guide <ArrowRight className="w-3 h-3 group-hover/btn:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── 5. Bottom CTA Banner ─── */}
      <section className="py-20 bg-gradient-to-r from-blue-800 via-blue-700 to-cyan-600 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl pointer-events-none" />
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center space-y-5 relative z-10">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 backdrop-blur-md text-white text-xs font-bold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" /> Start Your IT Career
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl font-extrabold leading-tight">
            Ready to Put These Strategies Into Action?
          </h2>
          <p className="text-sm sm:text-base text-blue-100 max-w-xl mx-auto leading-relaxed">
            Talk to our senior career strategists for a customized 90-day learning and placement roadmap.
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
