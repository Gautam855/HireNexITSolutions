import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us — Our Mission, Values & Team | HireNex IT Solutions",
  description:
    "Learn about HireNex IT Solutions — a leading IT staffing and training company helping students, freshers, and professionals launch successful tech careers through mentorship, training, and direct placement.",
  openGraph: {
    title: "About Us | HireNex IT Solutions",
    description:
      "Meet the team behind HireNex IT Solutions. Learn about our mission to bridge the gap between IT talent and opportunity.",
    url: "/about",
    images: [
      {
        url: "/icon.png",
        width: 512,
        height: 512,
        alt: "About HireNex IT Solutions",
      },
    ],
    type: "website",
    siteName: "HireNex IT Solutions",
  },
  twitter: {
    card: "summary_large_image",
    site: "@hirenex",
    title: "About Us | HireNex IT Solutions",
    description:
      "Meet the team behind HireNex IT Solutions. Learn about our mission to bridge the gap between IT talent and opportunity.",
    images: ["/icon.png"],
  },
  alternates: {
    canonical: "/about",
  },
};

export default function AboutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
