import type { Metadata } from "next";
import Link from "next/link";
import { PixelParticles } from "@/components/pixel-particles";
import { GradientButton } from "@/components/gradient-button";
import { BLOG_POSTS } from "@/lib/constants";
import { ArrowRight, Clock } from "lucide-react";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Insights, tutorials, and trends from the Hire Nex IT Solutions team — stay updated with the latest in tech.",
};

export default function BlogPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-16 bg-navy-950 overflow-hidden">
        <div className="absolute inset-0 dot-grid-dark" />
        <div className="absolute top-0 left-1/4 w-[400px] h-[400px] blob blob-blue" />
        <PixelParticles count={8} />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
            Our <span className="text-shimmer">Blog</span>
          </h1>
          <p className="text-base sm:text-lg text-gray-300 max-w-lg mx-auto">
            Insights, tutorials, and the latest trends from our team of experts.
          </p>
        </div>
      </section>

      {/* Blog Grid */}
      <section className="py-20 bg-gray-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {BLOG_POSTS.map((post) => (
              <article
                key={post.id}
                className="group rounded-2xl overflow-hidden bg-white border border-gray-200/60 hover:shadow-xl hover:shadow-blue-700/5 transition-all duration-300"
              >
                <div className="relative h-44 bg-gradient-to-br from-navy-900 via-navy-800 to-blue-700 overflow-hidden">
                  <div className="absolute inset-0 dot-grid-dark opacity-30" />
                  <div className="absolute bottom-3 left-3">
                    <span className="px-3 py-1 text-[10px] font-semibold uppercase tracking-wider rounded-md bg-cyan-400/20 text-cyan-300">
                      {post.category}
                    </span>
                  </div>
                </div>
                <div className="p-5">
                  <div className="flex items-center gap-3 text-xs text-gray-500 mb-2.5">
                    <span>{post.date}</span>
                    <span className="w-1 h-1 rounded-full bg-gray-300" />
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {post.readTime}
                    </span>
                  </div>
                  <h2 className="text-base font-heading font-semibold text-navy-900 mb-2 group-hover:text-blue-700 transition-colors line-clamp-2">
                    {post.title}
                  </h2>
                  <p className="text-sm text-gray-600 leading-relaxed mb-4 line-clamp-3">
                    {post.excerpt}
                  </p>
                  <Link
                    href={`/blog/${post.slug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-blue-700 hover:text-blue-600 transition-colors group/link"
                  >
                    Read More
                    <ArrowRight className="w-3.5 h-3.5 group-hover/link:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </article>
            ))}
          </div>

          {/* Placeholder for more posts */}
          <div className="mt-12 text-center">
            <p className="text-gray-500 text-sm mb-4">
              More articles coming soon...
            </p>
            <GradientButton href="/contact" variant="outline">
              Subscribe for Updates
            </GradientButton>
          </div>
        </div>
      </section>
    </>
  );
}
