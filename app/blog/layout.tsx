import type { Metadata } from "next";

export const metadata: Metadata = {
  title:
    "Blog — IT Career Tips, Interview Prep & Tech Insights | HireNex IT Solutions",
  description:
    "Read expert articles on IT career guidance, interview preparation, resume tips, in-demand tech skills, and LinkedIn optimization from HireNex IT Solutions.",
  openGraph: {
    title: "Blog | HireNex IT Solutions",
    description:
      "Expert articles on IT career guidance, interview prep, resume tips, and tech skills to accelerate your career.",
    url: "/blog",
    images: [
      {
        url: "/icon.png",
        width: 512,
        height: 512,
        alt: "HireNex IT Solutions Blog",
      },
    ],
    type: "website",
    siteName: "HireNex IT Solutions",
  },
  twitter: {
    card: "summary_large_image",
    site: "@hirenex",
    title: "Blog | HireNex IT Solutions",
    description:
      "Expert articles on IT career guidance, interview prep, resume tips, and tech skills to accelerate your career.",
    images: ["/icon.png"],
  },
  alternates: {
    canonical: "/blog",
  },
};

export default function BlogLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
