import type { Metadata } from "next";

export const metadata: Metadata = {
  title:
    "IT Services — Training, Resume, Interview & Placement | HireNex IT Solutions",
  description:
    "Explore our full range of IT services including online training, resume building, interview preparation, coding test support, job support, LinkedIn optimization, career counseling, and profile marketing.",
  openGraph: {
    title: "IT Services | HireNex IT Solutions",
    description:
      "From training to placement — discover how HireNex IT Solutions accelerates your IT career with 8+ specialized services.",
    url: "/services",
    images: [
      {
        url: "/icon.png",
        width: 512,
        height: 512,
        alt: "HireNex IT Solutions Services",
      },
    ],
    type: "website",
    siteName: "HireNex IT Solutions",
  },
  twitter: {
    card: "summary_large_image",
    site: "@hirenex",
    title: "IT Services | HireNex IT Solutions",
    description:
      "From training to placement — discover how HireNex IT Solutions accelerates your IT career.",
    images: ["/icon.png"],
  },
  alternates: {
    canonical: "/services",
  },
};

export default function ServicesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
