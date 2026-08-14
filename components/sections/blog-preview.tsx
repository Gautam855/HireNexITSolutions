"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { ArrowRight, Clock } from "lucide-react";
import { SectionHeading } from "@/components/section-heading";
import { BLOG_POSTS } from "@/lib/constants";
import Link from "next/link";

export function BlogPreviewSection() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section className="py-20 sm:py-28 bg-gray-50" id="blog">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          label="Blog"
          title="Latest Insights"
          subtitle="Stay updated with the latest trends, tips, and insights from our team of experts."
        />

        <div
          ref={ref}
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {BLOG_POSTS.map((post, i) => (
            <motion.article
              key={post.id}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group rounded-2xl overflow-hidden bg-white border border-gray-200/60 hover:shadow-xl hover:shadow-blue-700/5 transition-all duration-300"
            >
              {/* Image placeholder */}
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

                <h3 className="text-base font-heading font-semibold text-navy-900 mb-2 group-hover:text-blue-700 transition-colors line-clamp-2">
                  {post.title}
                </h3>
                <p className="text-sm text-gray-600 leading-relaxed mb-4 line-clamp-2">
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
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
