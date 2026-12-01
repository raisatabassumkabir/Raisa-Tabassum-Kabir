import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CalendarDays, GraduationCap } from "lucide-react";

const stats = [
  { value: "3.63", label: "CGPA in CSE" },
  { value: "5", label: "Projects built" },
  { value: "3k+", label: "Images annotated" },
];

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-32 sm:pt-36">
      {/* Background: soft gradient mesh + fine grid */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute right-[-10%] top-[-20%] h-[720px] w-[720px] rounded-full bg-[radial-gradient(closest-side,rgba(37,99,235,0.18),transparent)]" />
        <div className="absolute left-[-15%] top-[30%] h-[520px] w-[520px] rounded-full bg-[radial-gradient(closest-side,rgba(14,165,233,0.12),transparent)]" />
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(15,23,42,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(15,23,42,0.05) 1px, transparent 1px)",
            backgroundSize: "64px 64px",
            maskImage: "radial-gradient(ellipse 80% 70% at 50% 30%, black 20%, transparent 75%)",
            WebkitMaskImage: "radial-gradient(ellipse 80% 70% at 50% 30%, black 20%, transparent 75%)",
          }}
        />
      </div>

      <div className="relative mx-auto grid max-w-6xl items-center gap-16 px-6 lg:grid-cols-12 lg:gap-10">
        {/* Left: intro */}
        <div className="lg:col-span-7">
          <span className="inline-flex animate-fade-in items-center gap-2.5 rounded-full border border-border bg-card px-3.5 py-1.5 text-xs font-medium shadow-sm">
            <span className="status-dot" />
            Open to new opportunities
          </span>

          <p className="mt-7 animate-fade-in text-base font-medium text-muted-foreground">
            Hi, I&apos;m <span className="text-foreground">Raisa Tabassum Kabir</span> 👋
          </p>

          <h1 className="mt-3 animate-slide-up font-display text-[clamp(2.6rem,5.6vw,4.5rem)] leading-[1.03]">
            Engineering <span className="text-gradient-brand">reliable software</span>, designed with care.
          </h1>

          <p
            className="mt-6 max-w-xl animate-slide-up text-lg leading-relaxed text-muted-foreground"
            style={{ animationDelay: "120ms" }}
          >
            A Java-focused full-stack engineer who pairs solid back-end architecture in Spring Boot with clean,
            thoughtfully designed interfaces in React.
          </p>

          <div className="mt-9 flex animate-slide-up flex-wrap gap-3" style={{ animationDelay: "200ms" }}>
            <Link
              href="/#work"
              className="group inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-3 text-sm font-semibold text-white shadow-[0_8px_20px_-8px_rgba(37,99,235,0.6)] transition-all hover:-translate-y-0.5 hover:bg-blue-700"
            >
              View my work
              <ArrowRight size={16} className="transition-transform group-hover:translate-x-0.5" />
            </Link>
            <Link
              href="/meet"
              className="inline-flex items-center gap-2 rounded-lg border border-border bg-card px-5 py-3 text-sm font-semibold shadow-sm transition-all hover:-translate-y-0.5 hover:border-slate-300"
            >
              <CalendarDays size={16} className="text-primary" />
              Book a meeting
            </Link>
          </div>

          <dl className="mt-12 grid max-w-lg animate-fade-in grid-cols-3 gap-6 border-t border-border pt-8" style={{ animationDelay: "300ms" }}>
            {stats.map((s) => (
              <div key={s.label}>
                <dt className="sr-only">{s.label}</dt>
                <dd className="text-3xl font-semibold tracking-tight">{s.value}</dd>
                <dd className="mt-1 text-sm text-muted-foreground">{s.label}</dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Right: portrait composition */}
        <div className="relative mx-auto w-full max-w-[420px] animate-slide-up lg:col-span-5" style={{ animationDelay: "150ms" }}>
          <div className="relative">
          {/* Offset accent panel behind the photo */}
          <div
            aria-hidden
            className="absolute inset-0 translate-x-4 translate-y-4 rounded-[1.75rem] bg-gradient-to-br from-blue-600 to-indigo-700 sm:translate-x-5 sm:translate-y-5"
          />

          {/* Photo */}
          <figure className="relative aspect-[4/5] overflow-hidden rounded-[1.75rem] bg-slate-200 shadow-[0_40px_80px_-40px_rgba(15,23,42,0.55)] ring-1 ring-slate-900/10">
            <Image
              src="/images/raisa.jpg"
              alt="Portrait of Raisa Tabassum Kabir"
              fill
              priority
              sizes="(min-width: 1024px) 420px, 90vw"
              className="object-cover object-[40%_25%]"
            />
            <div className="pointer-events-none absolute inset-0 rounded-[1.75rem] ring-1 ring-inset ring-white/20" />

            {/* Availability tag */}
            <figcaption className="absolute right-4 top-4 inline-flex items-center gap-2 rounded-full bg-white/90 px-3 py-1.5 text-xs font-medium text-slate-800 shadow-sm backdrop-blur">
              <span className="status-dot" /> Available for work
            </figcaption>
          </figure>
          </div>

          {/* Credential card */}
          <div className="relative z-10 -mt-14 ml-4 mr-8 rounded-2xl border border-slate-200/80 bg-white/95 p-5 shadow-[0_24px_48px_-24px_rgba(15,23,42,0.4)] backdrop-blur sm:absolute sm:-bottom-10 sm:-left-12 sm:m-0 sm:w-[300px]">
            <div className="flex items-start gap-3">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-slate-900 text-white">
                <GraduationCap size={18} />
              </span>
              <div className="min-w-0">
                <p className="text-sm font-semibold leading-tight">B.Sc. in Computer Science &amp; Engineering</p>
                <p className="mt-0.5 text-xs text-muted-foreground">Southeast University · Dhaka</p>
              </div>
            </div>
            <div className="mt-4 flex items-end justify-between">
              <span className="eyebrow">CGPA</span>
              <span className="text-sm text-muted-foreground">
                <span className="text-2xl font-semibold tracking-tight text-foreground">3.63</span> / 4.00
              </span>
            </div>
            <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-slate-100">
              <div className="h-full w-[90.75%] rounded-full bg-gradient-to-r from-blue-600 to-indigo-600" />
            </div>
          </div>
        </div>
      </div>

      <TechMarquee />
    </section>
  );
}

const tech = [
  "Java", "Spring Boot", "Spring Security", "JavaScript", "React", "Node.js", "Express",
  "Python", "MySQL", "MongoDB", "Supabase", "Maven", "Git", "HTML5", "CSS3", "Tailwind CSS",
];

function TechMarquee() {
  const items = [...tech, ...tech];
  return (
    <div className="relative mt-28 border-y border-border bg-card py-5">
      <div
        className="overflow-hidden"
        style={{
          maskImage: "linear-gradient(to right, transparent, black 10%, black 90%, transparent)",
          WebkitMaskImage: "linear-gradient(to right, transparent, black 10%, black 90%, transparent)",
        }}
      >
        <div className="flex w-max animate-marquee items-center gap-12 whitespace-nowrap">
          {items.map((t, i) => (
            <span key={`${t}-${i}`} className="flex items-center gap-12 text-base font-medium text-slate-500">
              {t}
              <span className="h-1 w-1 rounded-full bg-slate-300" />
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
