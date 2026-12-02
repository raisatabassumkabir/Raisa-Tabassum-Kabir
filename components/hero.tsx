import Link from "next/link";
import { ArrowRight, CheckCircle2, Sparkles } from "lucide-react";
import { CodeWindow } from "@/components/code-window";

const stats = [
  { value: "3.63", label: "CGPA in CSE" },
  { value: "5", label: "Projects built" },
  { value: "3k+", label: "Images annotated" },
];

const tools = [
  "Java", "Spring Boot", "React", "TypeScript", "Node.js", "Express",
  "Python", "MySQL", "MongoDB", "Supabase", "Tailwind CSS", "Figma",
];

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden pt-32 sm:pt-40">
      {/* Soft, slowly drifting background wash */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="animate-drift absolute -right-24 top-[-60px] h-[520px] w-[520px] rounded-full bg-sage-soft blur-3xl" />
        <div className="animate-drift-slow absolute -left-40 top-72 h-[420px] w-[420px] rounded-full bg-sand blur-3xl" />
      </div>

      <div className="mx-auto grid max-w-6xl items-center gap-16 px-6 lg:grid-cols-12 lg:gap-10">
        {/* Intro */}
        <div className="min-w-0 lg:col-span-6">
          <p className="eyebrow inline-flex animate-fade-in items-center gap-2.5 rounded-full border border-border bg-card/70 px-4 py-2 !text-[10.5px] backdrop-blur sm:!text-xs">
            <span className="status-dot" /> Software Engineer · Dhaka, Bangladesh
          </p>

          <h1 className="mt-7 animate-slide-up font-display text-[clamp(2.5rem,4.8vw,3.75rem)] leading-[1.08]">
            Raisa Tabassum Kabir
          </h1>

          <p
            className="mt-5 max-w-xl animate-slide-up font-display text-[clamp(1.15rem,1.7vw,1.4rem)] leading-[1.55] text-muted-foreground"
            style={{ animationDelay: "100ms" }}
          >
            I build <em>reliable</em> software with Java &amp; Spring Boot, and craft clean, thoughtful interfaces in
            React.
          </p>

          <div className="mt-9 flex animate-slide-up flex-wrap items-center gap-4" style={{ animationDelay: "180ms" }}>
            <Link
              href="/#work"
              className="group inline-flex items-center gap-2 rounded-full bg-sage px-6 py-3 text-sm font-medium text-white transition-all hover:-translate-y-0.5 hover:bg-forest"
            >
              View my work
              <ArrowRight size={16} className="transition-transform group-hover:translate-x-0.5" />
            </Link>
            <Link
              href="/meet"
              className="inline-flex items-center rounded-full border border-input bg-card/60 px-6 py-3 text-sm font-medium text-foreground transition-all hover:-translate-y-0.5 hover:border-sage hover:text-sage"
            >
              Book a meeting
            </Link>
          </div>

          <dl className="mt-12 flex animate-fade-in flex-wrap gap-x-10 gap-y-4 border-t border-border pt-8" style={{ animationDelay: "280ms" }}>
            {stats.map((s) => (
              <div key={s.label}>
                <dt className="sr-only">{s.label}</dt>
                <dd className="font-display text-3xl text-forest">{s.value}</dd>
                <dd className="mt-1 text-sm text-muted-foreground">{s.label}</dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Animated code window */}
        <div className="relative min-w-0 animate-slide-up lg:col-span-6" style={{ animationDelay: "160ms" }}>
          <div className="relative mx-auto max-w-[520px] lg:ml-auto lg:mr-0">
            <CodeWindow />

            <div className="soft-card animate-float absolute -left-6 -top-6 hidden items-center gap-2.5 px-4 py-3 sm:flex">
              <span className="grid h-8 w-8 place-items-center rounded-full bg-sage-soft text-sage">
                <CheckCircle2 size={16} />
              </span>
              <div>
                <p className="text-sm font-medium">API ready</p>
                <p className="text-xs text-muted-foreground">Spring Boot · MySQL</p>
              </div>
            </div>

            <div
              className="soft-card animate-float absolute -bottom-7 -right-4 hidden items-center gap-2.5 px-4 py-3 sm:flex"
              style={{ animationDelay: "-3s" }}
            >
              <span className="grid h-8 w-8 place-items-center rounded-full bg-sand text-[#8a6a45]">
                <Sparkles size={16} />
              </span>
              <div>
                <p className="text-sm font-medium">Pixel-perfect UI</p>
                <p className="text-xs text-muted-foreground">React · Figma to code</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Quiet tools strip */}
      <div className="mt-28 border-y border-border py-6">
        <div
          className="mx-auto max-w-6xl overflow-hidden px-6"
          style={{
            maskImage: "linear-gradient(to right, transparent, black 8%, black 92%, transparent)",
            WebkitMaskImage: "linear-gradient(to right, transparent, black 8%, black 92%, transparent)",
          }}
        >
          <div className="flex w-max animate-marquee items-center gap-10 whitespace-nowrap">
            {[...tools, ...tools].map((t, i) => (
              <span key={`${t}-${i}`} className="flex items-center gap-10 text-[15px] text-muted-foreground">
                {t}
                <span className="h-1 w-1 rounded-full bg-sage-light" />
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
