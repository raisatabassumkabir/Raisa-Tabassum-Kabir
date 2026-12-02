import { ArrowUpRight } from "lucide-react";
import { BookingForm } from "@/components/booking-form";
import { Reveal } from "@/components/reveal";
import { CopyEmail } from "@/components/copy-email";
import { gmailComposeUrl, site } from "@/lib/site";

export function ContactSection({ asPage = false }: { asPage?: boolean }) {
  const Heading = asPage ? "h1" : "h2";
  return (
    <section id="contact" className={asPage ? "pb-6 pt-28 sm:pt-32" : "scroll-mt-16 py-24 md:py-28"}>
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="on-dark overflow-hidden rounded-[2rem] bg-forest px-6 py-14 text-paper sm:px-12 sm:py-16">
          <div className="grid gap-14 lg:grid-cols-12">
            <Reveal className="lg:col-span-5">
              <Heading className="font-display text-[clamp(2.2rem,4vw,3.1rem)] leading-[1.1]">
                Let&apos;s <em>talk.</em>
              </Heading>
              <p className="mt-5 max-w-md text-[16px] leading-relaxed text-paper/80">
                Hiring for a software engineering role, or want to collaborate? Pick a call type and a time that suits
                you. The request comes straight to my inbox, and I&apos;ll confirm by email with a Google Meet or Zoom
                link.
              </p>

              <div className="mt-10 border-t border-paper/15 pt-8">
                <p className="text-sm text-paper/75">Prefer email?</p>
                <a
                  href={gmailComposeUrl("Hello Raisa")}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Email ${site.email} using Gmail (opens in a new tab)`}
                  className="group mt-2 inline-flex items-center gap-2 break-all font-display text-lg text-paper transition-colors hover:text-sage-light sm:text-xl"
                >
                  {site.email}
                  <ArrowUpRight size={18} aria-hidden className="shrink-0 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
                <div className="mt-4">
                  <CopyEmail />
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
