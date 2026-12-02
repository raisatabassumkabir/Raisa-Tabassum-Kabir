import type { Metadata, Viewport } from "next";
import { Fraunces, Hanken_Grotesk } from "next/font/google";
import "./globals.css";
import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { SpotlightTracker } from "@/components/spotlight";
import { site } from "@/lib/site";

const serif = Fraunces({ subsets: ["latin"], style: ["normal", "italic"], axes: ["SOFT", "opsz"], variable: "--font-serif" });
const body = Hanken_Grotesk({ subsets: ["latin"], variable: "--font-body" });

const description =
  "Raisa Tabassum Kabir is a software engineer in Dhaka building reliable full-stack applications with Java, Spring Boot, React and MongoDB.";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} — Software Engineer`,
    template: `%s — ${site.name}`,
  },
  description,
  keywords: ["Software Engineer", "Java", "Spring Boot", "React", "Full Stack", "Dhaka", "Raisa Tabassum Kabir"],
  authors: [{ name: site.name }],
  openGraph: {
    title: `${site.name} — Software Engineer`,
    description,
    url: site.url,
    siteName: site.name,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} — Software Engineer`,
    description,
  },
};

export const viewport: Viewport = {
  themeColor: "#faf7f2",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${serif.variable} ${body.variable}`}
      suppressHydrationWarning
    >
      <head>
        {/* Enable scroll-reveal styles only when JS runs; reveal everything after 3s as a safety net. */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "document.documentElement.classList.add('js');setTimeout(function(){document.querySelectorAll('.reveal').forEach(function(e){e.classList.add('is-visible')})},3000);",
          }}
        />
      </head>
      <body className="min-h-screen bg-background font-sans text-foreground antialiased" suppressHydrationWarning>
        <SpotlightTracker />
        <Navigation />
        <main className="min-h-screen">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
