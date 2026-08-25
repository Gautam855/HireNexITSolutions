"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { SectionHeading } from "@/components/section-heading";
import { GradientButton } from "@/components/gradient-button";
import { BRAND, SERVICES } from "@/lib/constants";
import {
  Mail, Phone, MapPin, Clock, Send, CheckCircle, AlertCircle, Loader2, MessageCircle,
} from "lucide-react";
import { motion } from "framer-motion";
import { PixelParticles } from "@/components/pixel-particles";

interface ContactFormData {
  name: string;
  email: string;
  phone: string;
  service: string;
  message: string;
}

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const { register, handleSubmit, formState: { errors }, reset } = useForm<ContactFormData>();

  const onSubmit = async (data: ContactFormData) => {
    setLoading(true);
    setErrorMessage(null);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      const result = await res.json();

      if (!res.ok || !result.success) {
        throw new Error(result.message || "Failed to send message. Please try again.");
      }

      setSubmitted(true);
      reset();
      setTimeout(() => setSubmitted(false), 8000);
    } catch (err: any) {
      setErrorMessage(err.message || "Something went wrong. Please try again or reach out on WhatsApp.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {/* Hero Banner */}
      <section className="relative pt-32 pb-16 bg-navy-950 overflow-hidden">
        <div className="absolute inset-0 dot-grid-dark" />
        <div className="absolute top-0 right-0 w-[400px] h-[400px] blob blob-blue" />
        <PixelParticles count={8} />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}
            className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
            Get In Touch
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }}
            className="text-base sm:text-lg text-gray-300 max-w-lg mx-auto">
            Have questions about our services? Want to join our talent pool? Let&apos;s talk.
          </motion.p>
        </div>
      </section>

      {/* Contact Content */}
      <section className="py-16 sm:py-24 bg-gray-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-5 gap-10 lg:gap-16">
            {/* Form */}
            <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }} className="lg:col-span-3">
              <div className="bg-white rounded-2xl border border-gray-200/60 shadow-lg shadow-blue-700/[0.03] p-7 sm:p-10">
                <h2 className="font-heading text-xl font-semibold text-navy-900 mb-6">Send Us a Message</h2>

                {submitted && (
                  <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}
                    className="mb-6 flex items-center gap-3 p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-700">
                    <CheckCircle className="w-5 h-5 shrink-0" />
                    <p className="text-sm font-medium">Thank you! Your message has been sent to info@hirenexitsolutions.com. We&apos;ll get back to you within 24 hours.</p>
                  </motion.div>
                )}

                {errorMessage && (
                  <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}
                    className="mb-6 flex items-center gap-3 p-4 rounded-xl bg-red-50 border border-red-200 text-red-700">
                    <AlertCircle className="w-5 h-5 shrink-0" />
                    <p className="text-sm font-medium">{errorMessage}</p>
                  </motion.div>
                )}

                <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1.5">Full Name *</label>
                      <input id="name" type="text" placeholder="John Doe"
                        disabled={loading}
                        {...register("name", { required: "Name is required" })}
                        className={`w-full px-4 py-3 text-sm rounded-xl border bg-gray-50 text-navy-900 placeholder:text-gray-400 focus:outline-none focus:border-blue-700/50 focus:ring-2 focus:ring-blue-700/10 transition-colors ${errors.name ? "border-red-400" : "border-gray-200"}`} />
                      {errors.name && <p className="mt-1 text-xs text-red-500">{errors.name.message}</p>}
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1.5">Email Address *</label>
                      <input id="email" type="email" placeholder="john@example.com"
                        disabled={loading}
                        {...register("email", { required: "Email is required", pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: "Invalid email" } })}
                        className={`w-full px-4 py-3 text-sm rounded-xl border bg-gray-50 text-navy-900 placeholder:text-gray-400 focus:outline-none focus:border-blue-700/50 focus:ring-2 focus:ring-blue-700/10 transition-colors ${errors.email ? "border-red-400" : "border-gray-200"}`} />
                      {errors.email && <p className="mt-1 text-xs text-red-500">{errors.email.message}</p>}
                    </div>
                  </div>
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1.5">Phone Number</label>
                      <input id="phone" type="tel" placeholder="+91 8982234590" {...register("phone")}
                        disabled={loading}
                        className="w-full px-4 py-3 text-sm rounded-xl border border-gray-200 bg-gray-50 text-navy-900 placeholder:text-gray-400 focus:outline-none focus:border-blue-700/50 focus:ring-2 focus:ring-blue-700/10 transition-colors" />
                    </div>
                    <div>
                      <label htmlFor="service" className="block text-sm font-medium text-gray-700 mb-1.5">Service Needed *</label>
                      <select id="service" {...register("service", { required: "Please select a service" })}
                        disabled={loading}
                        className={`w-full px-4 py-3 text-sm rounded-xl border bg-gray-50 text-navy-900 focus:outline-none focus:border-blue-700/50 focus:ring-2 focus:ring-blue-700/10 transition-colors ${errors.service ? "border-red-400" : "border-gray-200"}`}>
                        <option value="">Select a service</option>
                        {SERVICES.map((s) => <option key={s.slug} value={s.title}>{s.title}</option>)}
                      </select>
                      {errors.service && <p className="mt-1 text-xs text-red-500">{errors.service.message}</p>}
                    </div>
                  </div>
                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1.5">Your Message *</label>
                    <textarea id="message" rows={5} placeholder="Tell us about your goals..."
                      disabled={loading}
                      {...register("message", { required: "Message is required", minLength: { value: 10, message: "At least 10 characters" } })}
                      className={`w-full px-4 py-3 text-sm rounded-xl border bg-gray-50 text-navy-900 placeholder:text-gray-400 focus:outline-none focus:border-blue-700/50 focus:ring-2 focus:ring-blue-700/10 transition-colors resize-none ${errors.message ? "border-red-400" : "border-gray-200"}`} />
                    {errors.message && <p className="mt-1 text-xs text-red-500">{errors.message.message}</p>}
                  </div>
                  <GradientButton type="submit" size="lg" className="w-full sm:w-auto" disabled={loading}>
                    {loading ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" /> Sending...
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4" /> Send Message
                      </>
                    )}
                  </GradientButton>
                </form>
              </div>
            </motion.div>

            {/* Contact Info */}
            <motion.div initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6, delay: 0.2 }} className="lg:col-span-2 space-y-6">
              {[
                { icon: <Mail className="w-5 h-5" />, label: "Email Us", value: BRAND.email, href: `mailto:${BRAND.email}` },
                { icon: <Phone className="w-5 h-5" />, label: "Call Us", value: BRAND.phone, href: `tel:${BRAND.phone}` },
                { icon: <MapPin className="w-5 h-5" />, label: "Visit Us", value: BRAND.address, href: "#" },
                { icon: <Clock className="w-5 h-5" />, label: "Business Hours", value: "Mon – Fri: 7:30 PM – 4:30 AM IST", href: "#" },
                { icon: <MessageCircle className="w-5 h-5" />, label: "WhatsApp", value: "Chat with us instantly", href: `https://wa.me/${BRAND.whatsapp.replace(/[^0-9]/g, "")}` },
              ].map((item) => (
                <a key={item.label} href={item.href}
                  target={item.href.startsWith("http") ? "_blank" : undefined}
                  rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                  className="flex items-start gap-4 p-5 rounded-2xl bg-white border border-gray-200/60 hover:shadow-lg hover:shadow-blue-700/5 hover:border-blue-700/20 transition-all duration-300 group">
                  <div className="flex items-center justify-center w-11 h-11 rounded-xl bg-blue-700/10 text-blue-700 group-hover:bg-brand-gradient group-hover:text-white transition-all duration-300 shrink-0">
                    {item.icon}
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-gray-500 mb-0.5">{item.label}</p>
                    <p className="text-sm font-medium text-navy-900">{item.value}</p>
                  </div>
                </a>
              ))}
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
}
