import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";

const stats = [
  { value: "3.63", label: "CGPA in Computer Science & Engineering" },
  { value: "3,000+", label: "Annotated images in my sign-language research dataset" },
  { value: "5", label: "Projects built across web apps and research" },
];

export function AboutSection() {
  return (
    <section id="about" className="scroll-mt-24 py-28 md:py-36">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          index="01"
          label="About"
          title={
            <>
              Clean code, careful design, <em className="text-primary">real</em> impact.
            </>
          }
        />

        <div className="grid gap-12 md:grid-cols-12">
          <Reveal className="space-y-6 text-lg leading-relaxed text-muted-foreground md:col-span-7">
            <p>
              I&apos;m a software engineer with a strong foundation in Java, algorithms and object-oriented design,
              earned through my B.Sc. in Computer Science and Engineering. I like building applications that feel
              simple on the surface and stay dependable underneath.
            </p>
            <p>
              My work ranges from a full-stack library management system and a MERN e-commerce store to computer
              vision research on Bangla Sign Language recognition. Whatever the project, I care about readable code,
              sensible architecture, and the experience of the people using it.
            </p>
          </Reveal>

          <Reveal delay={120} className="md:col-span-4 md:col-start-9">
            <div className="card-elevated spotlight rounded-2xl p-7">
              <p className="eyebrow">Currently</p>
              <p className="mt-3 font-display text-xl leading-snug tracking-tight">
                Open to software engineering roles and new collaborations.
              </p>
              <div className="mt-6 flex flex-wrap gap-2">
                {["Backend", "Full Stack", "Java", "Web"].map((t) => (
                  <span key={t} className="rounded-full bg-muted px-3 py-1 text-xs">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
        </div>

        <div className="mt-20 grid border-t border-border sm:grid-cols-3">
          {stats.map((s, i) => (
            <Reveal
              key={s.label}
              delay={i * 100}
              className="border-b border-border py-8 sm:border-b-0 sm:border-r sm:px-8 sm:first:pl-0 sm:last:border-r-0"
            >
              <p className="font-display text-5xl leading-none">{s.value}</p>
              <p className="mt-3 max-w-[16rem] text-sm text-muted-foreground">{s.label}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
