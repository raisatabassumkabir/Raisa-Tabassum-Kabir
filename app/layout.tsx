import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
});

export const metadata: Metadata = {
  title: "Ahmad Shah | Senior Distributed Systems Engineer",
  description: "Senior Distributed Systems Engineer & Platform Architect specializing in SaaS, cloud infrastructure, and high-throughput systems. 5+ years experience, 99.99% uptime track record.",
  keywords: ["Distributed Systems", "Software Engineer", "Cloud Architecture", "Next.js", "Go", "AWS", "Kubernetes"],
  authors: [{ name: "Ahmad Shah" }],
  openGraph: {
    title: "Ahmad Shah | Senior Distributed Systems Engineer",
    description: "Senior Distributed Systems Engineer & Platform Architect",
    url: "https://ahmadstx.com",
    siteName: "Ahmad Shah Portfolio",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Ahmad Shah | Senior Distributed Systems Engineer",
    description: "Senior Distributed Systems Engineer & Platform Architect",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable}`}>
      <body className="min-h-screen bg-background text-foreground antialiased" suppressHydrationWarning>
        <Navigation />
        <main className="min-h-screen">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
