import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";

const courses = [
  "Data Structures & Algorithms",
  "Object-Oriented Programming",
  "Discrete Mathematics",
  "Operating Systems",
  "Database Management",
  "Java & Advanced Java",
];

export function ExperienceTimeline() {
  return (
    <section id="education" className="scroll-mt-20 bg-sand-deep py-24 md:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading title="Education" />

        <Reveal className="soft-card grid gap-10 p-8 sm:p-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <h3 className="font-display text-2xl leading-snug sm:text-[1.75rem]">
              Bachelor of Science in Computer Science &amp; Engineering
            </h3>
            <p className="mt-2 text-sm text-muted-foreground">Southeast University · Dhaka · CGPA 3.61 / 4.00</p>
          </div>

          <div className="md:col-span-6 md:col-start-7">
            <h4 className="font-display text-lg">Core coursework</h4>
            <ul className="mt-3 grid gap-x-6 sm:grid-cols-2">
              {courses.map((c) => (
                <li key={c} className="flex items-center gap-3 border-b border-border py-3 text-[15px]">
                  <span aria-hidden className="h-1.5 w-1.5 shrink-0 rounded-full bg-sage-light" />
                  {c}
                </li>
              ))}
            </ul>
            <p className="mt-6 text-[15px] leading-relaxed text-foreground/80">
              Along the way I built several university projects, including the Library Management System and the
              BiyeShaddi matchmaking platform.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
