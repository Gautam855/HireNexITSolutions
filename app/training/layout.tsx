import type { Metadata } from "next";

export const metadata: Metadata = {
  title:
    "IT Training Programs — Data Analytics, ML, Python & More | HireNex IT Solutions",
  description:
    "Enroll in industry-ready IT training programs: Business Analyst, Data Analyst, Data Scientist, Machine Learning, Java, Python, Software Development, and Project Management. Live mentorship and placement support included.",
  openGraph: {
    title: "IT Training Programs | HireNex IT Solutions",
    description:
      "Master in-demand tech skills with hands-on training programs. From Data Analytics to Machine Learning — get certified and get placed.",
    url: "/training",
    images: [
      {
        url: "/icon.png",
        width: 512,
        height: 512,
        alt: "HireNex IT Solutions Training Programs",
      },
    ],
    type: "website",
    siteName: "HireNex IT Solutions",
  },
  twitter: {
    card: "summary_large_image",
    site: "@hirenex",
    title: "IT Training Programs | HireNex IT Solutions",
    description:
      "Master in-demand tech skills with hands-on training programs. From Data Analytics to Machine Learning — get certified and get placed.",
    images: ["/icon.png"],
  },
  alternates: {
    canonical: "/training",
  },
};

export default function TrainingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
