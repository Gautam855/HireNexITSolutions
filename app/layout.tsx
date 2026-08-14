import type { Metadata } from "next";
import { Inter, Sora } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { FloatingButtons } from "@/components/floating-buttons";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const sora = Sora({
  variable: "--font-sora",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "IT Staffing Agency & IT Recruitment Solutions — Hire Nex IT Solutions",
    template: "%s | Hire Nex IT Solutions",
  },
  description:
    "Hire Nex IT Solutions is a leading IT staffing agency connecting verified tech talent with global companies. Training, resume building, interview support, and placement services.",
  keywords: [
    "IT staffing",
    "IT recruitment",
    "tech talent",
    "job placement",
    "IT training",
    "resume building",
    "interview preparation",
    "career counseling",
    "Hire Nex",
  ],
  openGraph: {
    title: "IT Staffing Agency — Hire Nex IT Solutions",
    description:
      "Hire Smarter. Get Hired Faster. Connecting verified talent with global companies across IT, Engineering, and Business roles.",
    type: "website",
    locale: "en_IN",
    siteName: "Hire Nex IT Solutions",
  },
  twitter: {
    card: "summary_large_image",
    title: "Hire Nex IT Solutions — IT Staffing Agency",
    description: "Hire Smarter. Get Hired Faster.",
  },
  icons: {
    icon: [
      { url: "/icon.png", type: "image/png" },
      { url: "/favicon.ico", sizes: "any" },
    ],
    apple: "/apple-icon.png",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${sora.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-gray-50">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <FloatingButtons />
      </body>
    </html>
  );
}
