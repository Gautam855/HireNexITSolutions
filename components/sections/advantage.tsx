"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useInView } from "react-intersection-observer";
import {
  CheckCircle2,
  XCircle,
  HelpCircle,
  ChevronDown,
  Sparkles,
  ArrowRight,
} from "lucide-react";
import { SectionHeading } from "@/components/section-heading";
import { GradientButton } from "@/components/gradient-button";

const COMPARISON_POINTS = [
  {
    traditional: "Applying on job portals for months with no response",
    hirenex: "Direct introductions to hiring managers at 200+ partner companies",
  },
  {
    traditional: "Resume gets rejected automatically by computer scanner",
    hirenex: "Professional ATS resume made to pass all scanner checks",
  },
  {
    traditional: "Going to interviews without knowing what will be asked",
    hirenex: "1-on-1 practice interview calls with senior IT engineers",
  },
  {
    traditional: "No help when you get stuck with office work in a new job",
    hirenex: "Daily on-the-job support from mentors so you work stress-free",
  },
  {
    traditional: "Confused about which course or computer skill to learn",
    hirenex: "Clear 1-on-1 career counseling with roadmap for freshers",
  },
];

const FAQS = [
  {
    question: "Is there any fee to register and join your talent pool?",
    answer:
      "No! Registering with us is 100% free. You can submit your resume, explore jobs, and talk to our career team without any upfront registration charge.",
  },
  {
    question: "How do the practice interview calls work?",
    answer:
      "You get on a 1-on-1 video call with a friendly senior IT working professional. They ask you real interview questions, give you feedback on your answers, and tell you how to answer better.",
  },
  {
    question: "Can I apply if I am from a non-IT or arts/commerce background?",
    answer:
      "Yes, absolutely! Many of our successfully placed students come from mechanical, civil, B.Com, B.Sc, and other non-coding backgrounds. Our courses start from absolute zero.",
  },
  {
    question: "What is on-the-job support?",
    answer:
      "When you start your new IT job, sometimes office tasks or coding bugs feel difficult. Our senior mentors help guide you via screen share after office hours so you complete your work successfully.",
  },
  {
    question: "How quickly do students get interview calls?",
    answer:
      "Once your resume and profile are ready, most candidates start getting interview calls within 2 to 4 weeks.",
  },
];

export function HireNexAdvantageSection() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  return (
    <section className="py-20 sm:py-28 bg-white" id="advantage">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          label="The HireNex Advantage"
          title="Why Students Love Learning With Us"
          subtitle="Compare how we make your job search faster and easier than doing it alone."
        />

        <div ref={ref} className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Comparison */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7 bg-gray-50 rounded-3xl border border-gray-200/80 p-6 sm:p-8"
          >
            <div className="flex items-center justify-between gap-4 mb-6 pb-4 border-b border-gray-200">
              <div>
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-blue-100 text-blue-800 text-xs font-semibold">
                  <Sparkles className="w-3 h-3" /> Quick Comparison
                </span>
                <h3 className="font-heading text-lg sm:text-xl font-bold text-navy-900 mt-2">
                  Applying Alone vs With HireNex
                </h3>
              </div>
              <div className="hidden sm:flex items-center gap-2 text-xs font-semibold">
                <span className="text-red-500">Applying Alone</span>
                <span>/</span>
                <span className="text-blue-700 font-bold">With HireNex</span>
              </div>
            </div>

            <div className="space-y-3.5">
              {COMPARISON_POINTS.map((item, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-2xl bg-white border border-gray-200/70 hover:shadow-md transition-all"
                >
                  <div className="grid sm:grid-cols-2 gap-3">
                    <div className="flex items-start gap-2 text-xs text-gray-500">
                      <XCircle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
                      <span>{item.traditional}</span>
                    </div>
                    <div className="flex items-start gap-2 text-xs font-semibold text-navy-900 pt-2 sm:pt-0 border-t sm:border-t-0 sm:border-l border-gray-100 sm:pl-3">
                      <CheckCircle2 className="w-4 h-4 text-cyan-600 shrink-0 mt-0.5" />
                      <span className="text-blue-950">{item.hirenex}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Simple metrics */}
            <div className="mt-6 pt-5 border-t border-gray-200 grid grid-cols-3 gap-2 text-center">
              <div className="p-3 rounded-xl bg-white border border-gray-200">
                <p className="text-lg font-bold text-blue-700 font-heading">2-3 Months</p>
                <p className="text-[11px] text-gray-500">Avg. Placement</p>
              </div>
              <div className="p-3 rounded-xl bg-white border border-gray-200">
                <p className="text-lg font-bold text-blue-700 font-heading">95%</p>
                <p className="text-[11px] text-gray-500">Success Rate</p>
              </div>
              <div className="p-3 rounded-xl bg-white border border-gray-200">
                <p className="text-lg font-bold text-blue-700 font-heading">200+</p>
                <p className="text-[11px] text-gray-500">Companies</p>
              </div>
            </div>
          </motion.div>

          {/* Right Column: FAQs */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-5 space-y-4"
          >
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-700 uppercase tracking-wider">
                <HelpCircle className="w-4 h-4" /> Got Questions?
              </span>
              <h3 className="font-heading text-2xl font-bold text-navy-900 mt-1">
                Frequently Asked Questions
              </h3>
            </div>

            <div className="space-y-3">
              {FAQS.map((faq, index) => {
                const isOpen = openFaq === index;
                return (
                  <div
                    key={index}
                    className={`rounded-2xl border transition-all overflow-hidden ${
                      isOpen
                        ? "bg-white border-blue-600/40 shadow-md"
                        : "bg-gray-50 border-gray-200 hover:bg-white"
                    }`}
                  >
                    <button
                      onClick={() => toggleFaq(index)}
                      className="w-full p-4 sm:p-5 flex items-center justify-between text-left gap-3 cursor-pointer"
                    >
                      <span className="font-heading text-sm font-semibold text-navy-900">
                        {faq.question}
                      </span>
                      <ChevronDown
                        className={`w-4 h-4 text-blue-600 transition-transform duration-200 shrink-0 ${
                          isOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.2 }}
                        >
                          <div className="px-4 pb-4 sm:px-5 sm:pb-5 text-xs sm:text-sm text-gray-600 leading-relaxed border-t border-gray-100 pt-3">
                            {faq.answer}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>

            {/* Talk to us prompt */}
            <div className="p-5 rounded-2xl bg-gradient-to-r from-navy-900 to-blue-900 text-white flex items-center justify-between gap-4 mt-6">
              <div>
                <p className="text-xs text-cyan-300 font-semibold uppercase tracking-wider">
                  Have more questions?
                </p>
                <p className="text-sm font-bold text-white mt-0.5">
                  Talk to our friendly career advisor.
                </p>
              </div>
              <GradientButton href="/contact" size="sm" className="shrink-0">
                Contact Us
                <ArrowRight className="w-3.5 h-3.5" />
              </GradientButton>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
