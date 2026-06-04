import type { Metadata } from "next";
import type { ReactNode } from "react";
import { IBM_Plex_Sans, IBM_Plex_Serif } from "next/font/google";
import "./globals.css";
import { LearningProvider } from "@/components/providers/learning-provider";
import { SiteHeader } from "@/components/layout/site-header";

const bodyFont = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-body",
});

const headingFont = IBM_Plex_Serif({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-heading",
});

export const metadata: Metadata = {
  title: "Bank Exam Preparation Portal",
  description: "A modern bank exam preparation website with topics, notes, revision, and progress tracking.",
};

export default async function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en" className={`${bodyFont.variable} ${headingFont.variable}`}>
      <body className="min-h-screen bg-white text-slate-900">
        <LearningProvider>
          <SiteHeader />
          {children}
        </LearningProvider>
      </body>
    </html>
  );
}
