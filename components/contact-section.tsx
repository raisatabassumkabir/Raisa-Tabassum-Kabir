import { ArrowUpRight } from "lucide-react";
import { BookingForm } from "@/components/booking-form";
import { Reveal } from "@/components/reveal";
import { CopyEmail } from "@/components/copy-email";
import { gmailComposeUrl, site } from "@/lib/site";

export function ContactSection({ asPage = false }: { asPage?: boolean }) {
  const Heading = asPage ? "h1" : "h2";
  return (
    <section
      id="contact"
      className={`relative overflow-hidden bg-ink text-paper ${asPage ? "pt-36 sm:pt-44" : "pt-28 md:pt-36"}`}
    >
      <div className="relative mx-auto max-w-6xl px-6 pb-24">
        <div aria-hidden className="pointer-events-none absolute -right-40 top-10 h-[420px] w-[420px] rounded-full bg-primary/25 blur-[120px]" />

        <div className="relative grid gap-16 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <p className="eyebrow flex items-center gap-3 text-white/50">
              <span className="text-blue-400">{asPage ? "Book" : "05"}</span>
              <span className="h-px w-8 bg-white/20" />
              {asPage ? "Schedule a meeting" : "Contact"}
            </p>
            <Heading className="mt-5 font-display text-[clamp(2.5rem,5vw,3.75rem)] leading-[1.05]">
              Let&apos;s <em className="!text-blue-400">talk.</em>
            </Heading>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-white/60">
              Hiring, collaborating, or just curious? Pick a meeting type and a time that suits you — the request lands
              directly in my inbox and I&apos;ll confirm by email with a Google Meet or Zoom link.
            </p>

            <div className="mt-12 space-y-6 border-t border-white/10 pt-8">
              <div>
                <p className="eyebrow text-white/40">Prefer email?</p>
                <a
                  href={gmailComposeUrl("Hello Raisa")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group mt-2 inline-flex items-center gap-2 break-all text-xl font-semibold tracking-tight text-paper transition-colors hover:text-blue-400 sm:text-2xl"
                >
                  {site.email}
                  <ArrowUpRight size={20} className="shrink-0 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
                <div className="mt-3 flex flex-wrap gap-4 text-sm text-white/50">
                  <a href={`mailto:${site.email}`} className="underline-offset-4 hover:text-white hover:underline">
                    Open in mail app
                  </a>
                  <CopyEmail />
                </div>
              </div>
              <div className="flex flex-wrap gap-6 text-sm">
                <a href={site.linkedin} target="_blank" rel="noopener noreferrer" className="text-white/60 hover:text-white">
                  LinkedIn ↗
                </a>
                <a href={site.github} target="_blank" rel="noopener noreferrer" className="text-white/60 hover:text-white">
                  GitHub ↗
                </a>
                <span className="text-white/40">Remote · {site.location}</span>
              </div>
            </div>
          </Reveal>

          <Reveal delay={120} className="lg:col-span-7">
            <div className="rounded-2xl border border-white/10 bg-ink-soft/80 p-6 backdrop-blur sm:p-10">
              <BookingForm />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
