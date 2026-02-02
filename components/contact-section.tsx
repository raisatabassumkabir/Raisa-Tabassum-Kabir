import Link from "next/link";
import { Mail, ArrowRight } from "lucide-react";

export function ContactSection() {
  return (
    <section className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">
          <span className="text-gradient">Let&apos;s Connect</span>
        </h2>
        <p className="text-muted-foreground max-w-2xl mx-auto mb-8">
          I&apos;m always interested in hearing about new opportunities and
          challenges. Whether you have a question or just want to say hi,
          feel free to reach out!
        </p>

        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <Link
            href="mailto:kabirraisatabassum@gmail.com"
            className="inline-flex items-center justify-center gap-2 px-8 py-3 rounded-lg bg-primary text-primary-foreground font-medium hover:bg-primary/90 transition-all glow-hover"
          >
            <Mail size={18} />
            Send me an email
          </Link>
          <Link
            href="/meet"
            className="inline-flex items-center justify-center gap-2 px-8 py-3 rounded-lg glass hover:bg-muted/50 font-medium transition-all"
          >
            Schedule a call
            <ArrowRight size={18} />
          </Link>
        </div>
      </div>
    </section>
  );
}
