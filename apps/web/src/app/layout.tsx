import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import "./globals.css";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { AuthProvider } from "@/components/auth/AuthProvider";
import { OnboardingBanner } from "@/components/auth/OnboardingBanner";

export const metadata: Metadata = {
  title: "Nebhron | Harness",
  description:
    "Free agent marketplace. Discover skills, MCP servers, and curated bundles. Install in one command for Cursor, Claude Code, and Codex.",
  metadataBase: new URL("https://nebhron.dev"),
  openGraph: {
    title: "Nebhron | Harness",
    description:
      "Discover, install, and bundle the best agent tooling. Search once, install everywhere.",
    url: "https://nebhron.dev",
    siteName: "Nebhron",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Nebhron | Harness",
    description:
      "The agent's app store. Skills, MCPs, and harness bundles. One command install.",
    creator: "@neerajbhargav",
  },
  keywords: ["agent", "skills", "MCP", "cursor", "claude", "marketplace", "nebhron"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${GeistSans.variable} ${GeistMono.variable} font-sans antialiased`}>
        <AuthProvider>
          <Nav />
          <OnboardingBanner />
          {children}
          <Footer />
        </AuthProvider>
      </body>
    </html>
  );
}
