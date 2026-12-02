import { ArrowUpRight } from "lucide-react";
import { BookingForm } from "@/components/booking-form";
import { Reveal } from "@/components/reveal";
import { CopyEmail } from "@/components/copy-email";
import { gmailComposeUrl, site } from "@/lib/site";

export function ContactSection({ asPage = false }: { asPage?: boolean }) {
  const Heading = asPage ? "h1" : "h2";
  return (
    <section id="contact" className={asPage ? "pt-28 pb-6 sm:pt-32" : "py-24 md:py-28"}>
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="on-dark overflow-hidden rounded-[2rem] bg-forest px-6 py-14 text-paper sm:px-12 sm:py-16">
          <div className="grid gap-14 lg:grid-cols-12">
            <Reveal className="lg:col-span-5">
              <p className="eyebrow !text-sage-light">{asPage ? "Schedule a meeting" : "05 · Contact"}</p>
              <Heading className="mt-4 font-display text-[clamp(2.2rem,4vw,3.1rem)] leading-[1.1]">
                Let&apos;s <em>talk.</em>
              </Heading>
              <p className="mt-5 max-w-md text-[16px] leading-relaxed text-paper/70">
                Hiring, collaborating, or just curious? Pick a meeting type and a time that suits you. The request lands
                straight in my inbox, and I&apos;ll confirm by email with a Google Meet or Zoom link.
              </p>

              <div className="mt-10 border-t border-paper/15 pt-8">
                <p className="text-sm text-paper/55">Prefer email?</p>
                <a
                  href={gmailComposeUrl("Hello Raisa")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group mt-2 inline-flex items-center gap-2 break-all font-display text-lg text-paper transition-colors hover:text-sage-light sm:text-xl"
                >
                  {site.email}
                  <ArrowUpRight size={18} className="shrink-0 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
                <div className="mt-3 flex flex-wrap gap-5 text-sm text-paper/55">
                  <a href={`mailto:${site.email}`} className="underline-offset-4 hover:text-paper hover:underline">
                    Open in mail app
                  </a>
                  <CopyEmail />
                </div>
                <div className="mt-8 flex gap-3">
                  <a
                    href={site.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-full border border-paper/20 px-4 py-2 text-sm text-paper/85 transition-colors hover:border-paper/50 hover:text-paper"
                  >
                    LinkedIn
                  </a>
                  <a
                    href={site.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-full border border-paper/20 px-4 py-2 text-sm text-paper/85 transition-colors hover:border-paper/50 hover:text-paper"
                  >
                    GitHub
                  </a>
                </div>
              </div>
            </Reveal>

            <Reveal delay={120} className="lg:col-span-7">
              <div className="rounded-[1.5rem] bg-forest-soft p-6 sm:p-9">
                <BookingForm />
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
