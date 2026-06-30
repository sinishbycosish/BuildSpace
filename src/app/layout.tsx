import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "BuildSpace OS | The Operating System for Creators",
  description:
    "A premium creator workspace with a live desktop, tasks, notes, AI, portfolio, files, finance, calendar, and integrations.",
  applicationName: "BuildSpace OS",
  keywords: [
    "creator operating system",
    "workspace",
    "AI productivity",
    "portfolio builder",
    "creator finance",
  ],
  openGraph: {
    title: "BuildSpace OS",
    description: "The Operating System for Creators.",
    type: "website",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#050505",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${inter.variable} ${spaceGrotesk.variable} h-full scroll-smooth antialiased`}
    >
      <body className="min-h-full bg-[#050505] text-zinc-50">{children}</body>
    </html>
  );
}
