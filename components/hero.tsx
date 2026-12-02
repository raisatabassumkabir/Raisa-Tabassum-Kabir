import Link from "next/link";
import { ArrowRight, Download } from "lucide-react";
import { CodeWindow } from "@/components/code-window";
import { CV_URL, hasCv } from "@/lib/cv";

const credentials = ["B.Sc. in Computer Science & Engineering, Southeast University", "10+ projects built · 1 research dataset"];

export function Hero() {
  const cv = hasCv();
  return (
    <section className="relative isolate overflow-hidden pb-24 pt-32 sm:pb-28 sm:pt-40">
      {/* Soft, slowly drifting background wash */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="animate-drift absolute -right-24 top-[-60px] h-[520px] w-[520px] rounded-full bg-sage-soft blur-3xl" />
        <div className="animate-drift-slow absolute -left-40 top-72 h-[420px] w-[420px] rounded-full bg-sand blur-3xl" />
      </div>

      <div className="mx-auto grid max-w-6xl items-center gap-16 px-6 lg:grid-cols-12 lg:gap-10">
        <div className="min-w-0 lg:col-span-6">
          <h1 className="animate-slide-up font-display text-[clamp(2.5rem,4.8vw,3.75rem)] leading-[1.08]">
            Raisa Tabassum Kabir
          </h1>

          <p
            className="mt-5 max-w-xl animate-slide-up font-display text-[clamp(1.15rem,1.7vw,1.4rem)] leading-[1.55] text-foreground/80"
            style={{ animationDelay: "80ms" }}
          >
            Full-stack software engineer. I build <em>reliable</em> back ends with Java, Spring Boot, Node and
            Express, and clean, responsive front ends in React.
          </p>

          <p
            className="mt-6 inline-flex animate-fade-in items-center gap-2.5 text-[15px] text-foreground/85"
            style={{ animationDelay: "140ms" }}
          >
            <span className="status-dot" aria-hidden />
            Open to software engineering roles · Based in Dhaka, Bangladesh
          </p>

          <div className="mt-9 flex animate-slide-up flex-wrap items-center gap-3" style={{ animationDelay: "200ms" }}>
            <Link
              href="#work"
              className="group inline-flex items-center gap-2 rounded-full bg-sage px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-forest"
            >
              View my work
              <ArrowRight size={16} className="transition-transform group-hover:translate-x-0.5" />
            </Link>
            {cv && (
              <a
                href={CV_URL}
                download
                className="inline-flex items-center gap-2 rounded-full border border-input bg-card/60 px-6 py-3 text-sm font-medium text-foreground transition-colors hover:border-sage hover:text-sage"
              >
                <Download size={16} />
                Download resume
              </a>
            )}
            <a
              href="#contact"
              className="inline-flex items-center rounded-full border border-input bg-card/60 px-6 py-3 text-sm font-medium text-foreground transition-colors hover:border-sage hover:text-sage"
            >
              Book a call
            </a>
          </div>

          <ul className="mt-12 space-y-1.5 border-t border-border pt-6 text-sm text-muted-foreground">
            {credentials.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
        </div>

        <div className="relative min-w-0 animate-slide-up lg:col-span-6" style={{ animationDelay: "160ms" }}>
          <div className="mx-auto max-w-[520px] lg:ml-auto lg:mr-0">
            <CodeWindow />
          </div>
        </div>
      </div>
    </section>
  );
}
