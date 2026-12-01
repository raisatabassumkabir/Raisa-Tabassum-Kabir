import type { Metadata } from "next";
import { Clock, Globe, Video } from "lucide-react";
import { ContactSection } from "@/components/contact-section";
import { meetingTypes } from "@/lib/site";

export const metadata: Metadata = {
  title: "Book a meeting",
  description: "Schedule a quick chat, project call or deep dive with Raisa Tabassum Kabir.",
};

const details = [
  { icon: Video, title: "Google Meet or Zoom", text: "I'll send a link once your time is confirmed." },
  { icon: Globe, title: "Your timezone", text: "Detected automatically and included with your request." },
  { icon: Clock, title: "Quick replies", text: "Requests are answered by email, usually within a day or two." },
];

export default function MeetPage() {
  return (
    <>
      <ContactSection asPage />

      <section className="py-24 md:py-32">
        <div className="mx-auto max-w-6xl px-6">
          <p className="eyebrow">Meeting types</p>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {meetingTypes.map((m) => (
              <div key={m.id} className="spotlight rounded-2xl border border-border bg-card p-7 transition-all hover:-translate-y-1 hover:shadow-lg">
                <div className="flex items-baseline justify-between">
                  <h2 className="font-display text-3xl">{m.title}</h2>
                  <span className="font-mono text-xs text-primary">{m.duration}</span>
                </div>
                <p className="mt-3 text-muted-foreground">{m.description}</p>
              </div>
            ))}
          </div>

          <div className="mt-16 grid gap-8 border-t border-border pt-10 sm:grid-cols-3">
            {details.map((d) => (
              <div key={d.title} className="flex gap-4">
                <d.icon size={20} className="mt-0.5 shrink-0 text-primary" />
                <div>
                  <p className="font-medium">{d.title}</p>
                  <p className="mt-1 text-sm text-muted-foreground">{d.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
