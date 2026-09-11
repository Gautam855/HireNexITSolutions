import type { Metadata } from "next";
import { Inter, Sora } from "next/font/google";
import { GoogleAnalytics, GoogleTagManager } from "@next/third-parties/google";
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
  metadataBase: new URL("https://hirenexitsolutions.com"),
  title: {
    default: "IT Staffing Agency & IT Recruitment Solutions — HireNex IT Solutions",
    template: "%s | HireNex IT Solutions",
  },
  description:
    "HireNex IT Solutions is a leading IT staffing agency connecting verified tech talent with global companies. Training, resume building, interview support, and placement services.",
  keywords: [
    "IT staffing",
    "IT recruitment",
    "tech talent",
    "job placement",
    "IT training",
    "resume building",
    "interview preparation",
    "career counseling",
    "HireNex",
  ],
  openGraph: {
    title: "IT Staffing Agency — HireNex IT Solutions",
    description:
      "Hire Smarter. Get Hired Faster. Connecting verified talent with global companies across IT, Engineering, and Business roles.",
    type: "website",
    locale: "en_IN",
    siteName: "HireNex IT Solutions",
    images: [
      {
        url: "/icon.png",
        width: 512,
        height: 512,
        alt: "HireNex IT Solutions",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: "@hirenex",
    title: "HireNex IT Solutions — IT Staffing Agency",
    description: "Hire Smarter. Get Hired Faster.",
    images: ["/icon.png"],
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
  verification: {
    google: "WIzhDdiMXCh5wcqS2_e8-sfwUHkA_KOcMtsyK-2lT6Q",
  },
  alternates: {
    canonical: "/",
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
      suppressHydrationWarning
    >
      <GoogleTagManager gtmId="GTM-KWB9X8XF" />
      <body className="min-h-full flex flex-col bg-gray-50" suppressHydrationWarning>
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <FloatingButtons />
      </body>
      <GoogleAnalytics gaId="G-QZ55RYZ7QJ" />
    </html>
  );
}
