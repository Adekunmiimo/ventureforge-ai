import type { Metadata, Viewport } from "next";

import "./globals.css";

import { ThemeProvider } from "@/components/layout/theme-provider";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";

export const metadata: Metadata = {
  title: {
    default: "VentureForge AI",
    template: "%s | VentureForge AI",
  },
  description:
    "Turn any business idea into an investor-ready strategic blueprint with AI-powered strategy, execution planning, and saved workspaces.",
  keywords: [
    "AI strategy builder",
    "startup strategy",
    "business plan generator",
    "founder tools",
    "investor-ready business plan",
    "go-to-market strategy",
    "VentureForge AI",
  ],
  authors: [{ name: "VentureForge AI" }],
  creator: "VentureForge AI",
  metadataBase: new URL("https://ventureforge.ai"),
  openGraph: {
    title: "VentureForge AI",
    description:
      "Turn raw business ideas into structured, investor-ready strategy blueprints.",
    type: "website",
    locale: "en_US",
    siteName: "VentureForge AI",
  },
  twitter: {
    card: "summary_large_image",
    title: "VentureForge AI",
    description:
      "AI-powered strategy operating system for founders and serious builders.",
  },
};

export const viewport: Viewport = {
  themeColor: "#020617",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body suppressHydrationWarning>
        <ThemeProvider>
          <div className="flex min-h-screen flex-col">
            <Navbar />

            <div className="flex-1">{children}</div>

            <Footer />
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}