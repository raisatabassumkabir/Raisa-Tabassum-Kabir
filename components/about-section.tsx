import Image from "next/image";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";

const facts = [
  ["Based in", "Dhaka, Bangladesh"],
  ["Education", "B.Sc. CSE, Southeast University"],
  ["Back end", "Java, Spring Boot, Node.js, Express"],
  ["Front end", "React, TypeScript, Tailwind CSS"],
];

export function AboutSection() {
  return (
    <section id="about" className="scroll-mt-20 py-24 md:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          title={
            <>
              Full-stack, from schema to <em>pixel.</em>
            </>
          }
        />

        <div className="grid items-center gap-14 md:grid-cols-12 md:gap-12">
          <Reveal className="md:col-span-5">
            <div className="relative mx-auto max-w-[380px] p-3">
              <div aria-hidden className="absolute inset-0 rounded-[1.75rem] border border-sage-light" />
              <figure className="relative aspect-[4/5] overflow-hidden rounded-[1.4rem] bg-muted shadow-[0_30px_60px_-32px_rgba(47,58,53,0.5)]">
                <Image
                  src="/images/raisa.jpg"
                  alt="Portrait of Raisa Tabassum Kabir"
                  fill
                  sizes="(min-width: 768px) 380px, 90vw"
                  className="object-cover object-[40%_22%] saturate-[0.88]"
                />
              </figure>
              <div className="mt-4 text-center">
                <p className="font-display text-lg">Raisa Tabassum Kabir</p>
                <p className="text-sm text-muted-foreground">Software Engineer</p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={120} className="md:col-span-7">
            <p className="max-w-[38rem] font-display text-[1.4rem] leading-[1.55]">
              I&apos;m a software engineer with a strong foundation in Java, algorithms and object-oriented design. I
              like building applications that feel simple on the surface and stay dependable underneath.
            </p>
            <p className="mt-5 max-w-[38rem] text-[17px] leading-relaxed text-foreground/80">
              My work ranges from Happy Women, an Android period and pregnancy tracker, to a MERN e-commerce store, a
              full-stack library system, a pixel-perfect Figma build and computer-vision research on Bangla Sign
              Language recognition.
            </p>

            <dl className="mt-10 grid max-w-[38rem] gap-x-10 gap-y-5 border-t border-border pt-6 text-[15px] sm:grid-cols-2">
              {facts.map(([k, v]) => (
                <div key={k}>
                  <dt className="text-sm text-muted-foreground">{k}</dt>
                  <dd className="mt-0.5 font-medium">{v}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
