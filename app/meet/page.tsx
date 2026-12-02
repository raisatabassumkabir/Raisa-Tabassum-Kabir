import type { Metadata } from "next";
import { Clock, Globe, Video } from "lucide-react";
import { ContactSection } from "@/components/contact-section";

export const metadata: Metadata = {
  title: "Book a call",
  description: "Book a quick chat, project call or deep dive with Raisa Tabassum Kabir.",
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

      <section aria-labelledby="how-it-works" className="pb-24 pt-12 md:pb-28">
        <div className="mx-auto max-w-6xl px-6">
          <h2 id="how-it-works" className="font-display text-2xl">
            How it works
          </h2>
          <div className="mt-6 grid gap-8 border-t border-border pt-8 sm:grid-cols-3">
            {details.map((d) => (
              <div key={d.title} className="flex gap-4">
                <d.icon size={20} aria-hidden className="mt-0.5 shrink-0 text-sage" />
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
