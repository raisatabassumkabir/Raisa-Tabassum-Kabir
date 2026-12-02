import Image from "next/image";
import { Code2, Layers, PenTool } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";

const facts = [
  ["Based in", "Dhaka, Bangladesh"],
  ["Education", "B.Sc. CSE, Southeast University"],
  ["CGPA", "3.63 / 4.00"],
  ["Focus", "Java · Spring Boot · React"],
];

const principles = [
  {
    icon: Code2,
    title: "Readable code",
    text: "Clear structure and naming, so the next person can move quickly without breaking things.",
  },
  {
    icon: Layers,
    title: "Sound architecture",
    text: "Grounded in data structures, OOP and database design, so systems stay dependable as they grow.",
  },
  {
    icon: PenTool,
    title: "Thoughtful interfaces",
    text: "Careful, responsive front ends that make the experience feel simple for the people using it.",
  },
];

export function AboutSection() {
  return (
    <section id="about" className="scroll-mt-20 py-28 md:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          index="01"
          label="About"
          title={
            <>
              Clean code, careful design and <em>real impact.</em>
            </>
          }
        />

        <div className="grid items-center gap-14 md:grid-cols-12 md:gap-12">
          {/* Portrait */}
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
              <figcaption className="mt-4 text-center">
                <p className="font-display text-lg">Raisa Tabassum Kabir</p>
                <p className="text-sm text-muted-foreground">Software Engineer</p>
              </figcaption>
            </div>
          </Reveal>

          {/* Story */}
          <Reveal delay={120} className="md:col-span-7">
            <p className="font-display text-[1.45rem] leading-[1.55]">
              I&apos;m a software engineer with a strong foundation in Java, algorithms and object-oriented design. I
              like building applications that feel simple on the surface and stay dependable underneath.
            </p>
            <p className="mt-5 text-[17px] leading-relaxed text-muted-foreground">
              My work ranges from a full-stack library management system and a MERN e-commerce store to a
              pixel-perfect Figma build and computer-vision research on Bangla Sign Language recognition.
            </p>

            <div className="mt-8 rounded-[1.25rem] bg-sand/70 p-6">
              <div className="flex items-center gap-2.5">
                <span className="status-dot" />
                <p className="text-sm font-medium">Open to software engineering roles and new collaborations</p>
              </div>
              <dl className="mt-5 grid gap-x-8 gap-y-3 border-t border-[#e2d6c6] pt-5 text-sm sm:grid-cols-2">
                {facts.map(([k, v]) => (
                  <div key={k} className="flex justify-between gap-4 sm:block">
                    <dt className="text-muted-foreground">{k}</dt>
                    <dd className="font-medium sm:mt-0.5">{v}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </Reveal>
        </div>

        <div className="mt-20 grid gap-5 sm:grid-cols-3">
          {principles.map((p, i) => (
            <Reveal key={p.title} delay={i * 100} className="soft-card spotlight p-7 transition-transform duration-500 hover:-translate-y-1">
              <span className="grid h-10 w-10 place-items-center rounded-full bg-sage-soft text-sage">
                <p.icon size={18} />
              </span>
              <h3 className="mt-6 font-display text-xl">{p.title}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-muted-foreground">{p.text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
