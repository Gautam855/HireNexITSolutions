import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Us — Get in Touch | HireNex IT Solutions",
  description:
    "Have questions about our IT training or staffing services? Contact HireNex IT Solutions via email, phone, or WhatsApp. We respond within 24 hours.",
  openGraph: {
    title: "Contact Us | HireNex IT Solutions",
    description:
      "Reach out to HireNex IT Solutions for IT training, career counseling, resume building, and placement services. We're here to help.",
    url: "/contact",
    images: [
      {
        url: "/icon.png",
        width: 512,
        height: 512,
        alt: "Contact HireNex IT Solutions",
      },
    ],
    type: "website",
    siteName: "HireNex IT Solutions",
  },
  twitter: {
    card: "summary_large_image",
    site: "@hirenex",
    title: "Contact Us | HireNex IT Solutions",
    description:
      "Reach out to HireNex IT Solutions for IT training, career counseling, resume building, and placement services.",
    images: ["/icon.png"],
  },
  alternates: {
    canonical: "/contact",
  },
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
