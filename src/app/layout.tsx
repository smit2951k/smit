import type { Metadata } from "next";
import { RouteFrame } from "@/components/RouteFrame";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.SITE_URL ||
      (process.env.VERCEL_PROJECT_PRODUCTION_URL
        ? "https://" + process.env.VERCEL_PROJECT_PRODUCTION_URL
        : "http://localhost:3000")
  ),
  title: "Chauhan Smit — Full Stack Developer | Digital Experiences",
  description:
    "Chauhan Smit is a full stack developer. Building digital experiences that look different, work beautifully, and solve real problems.",
  keywords: [
    "Chauhan Smit",
    "Full Stack Developer",
    "Creative Developer",
    "Next.js",
    "React",
    "GSAP",
    "Lenis",
    "Portfolio",
    "Gujarat",
  ],
  authors: [{ name: "Chauhan Smit", url: "https://smit-khaki.vercel.app" }],
  creator: "Chauhan Smit",
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://smit-khaki.vercel.app",
    title: "Chauhan Smit — Full Stack Developer | Digital Experiences",
    description:
      "Building digital experiences that look different, work beautifully, and solve real problems.",
    siteName: "Chauhan Smit",
  },
  twitter: {
    card: "summary_large_image",
    title: "Chauhan Smit — Full Stack Developer",
    description:
      "Building digital experiences that look different, work beautifully, and solve real problems.",
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN">
      <head>
        <meta name="theme-color" content="#080808" />
      </head>
      <body>
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <RouteFrame>{children}</RouteFrame>
      </body>
    </html>
  );
}
