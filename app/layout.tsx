import type { Metadata } from "next";
import "./globals.css";
import ScrollUp from "@/components/ScrollUp";
import localFont from "next/font/local";
import { SITE_URL } from "@/lib/site";

const cairo = localFont({
  src: "./fonts/Cairo-Bold.woff2",
  variable: "--cairo",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Amr Abdo | Full-Stack Developer",
    template: "%s | Amr Abdo",
  },
  description:
    "Amr Abdo is a full-stack developer specializing in Node.js, React, and Next.js, building APIs, databases, and fast, responsive websites and dashboards for brands in Egypt, Turkey, and Saudi Arabia.",
  icons: {
    icon: "/favicon.ico",
  },
  keywords: [
    "Amr Abdo",
    "Amr Abdo portfolio",
    "full stack developer",
    "full-stack developer",
    "Node.js developer",
    "frontend developer",
    "React developer",
    "Next.js developer",
    "Express",
    "PostgreSQL",
    "Prisma",
    "web developer",
    "Saudi Arabia developer",
    "Egypt developer",
    "JavaScript",
    "TypeScript",
    "React",
    "Next.js",
    "Node.js",
    "web performance",
    "SEO",
  ],
  openGraph: {
    title: "Amr Abdo | Full-Stack Developer",
    description:
      "Portfolio of Amr Abdo, a full-stack developer building APIs and web apps with Node.js, React, and Next.js.",
    url: "/",
    siteName: "Amr Abdo Portfolio",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        type: "image/jpeg",
        alt: "Amr Abdo - Full-Stack Developer",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Amr Abdo | Full-Stack Developer",
    description:
      "Portfolio of Amr Abdo, a full-stack developer building APIs and web apps with Node.js, React, and Next.js.",
    images: ["/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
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
    <html lang="en" className="dark" suppressHydrationWarning>
      <body className={` ${cairo.variable} antialiased`} suppressHydrationWarning>
        <ScrollUp />
        {children}
      </body>
    </html>
  );
}
