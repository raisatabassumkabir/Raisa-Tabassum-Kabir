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
    <section id="education" className="scroll-mt-20 bg-[#f4efe7] py-28 md:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          index="04"
          label="Education"
          title={
            <>
              Where the <em>foundations</em> were laid.
            </>
          }
        />

        <Reveal className="soft-card grid gap-10 p-8 sm:p-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="text-sm text-muted-foreground">Southeast University · Dhaka</p>
            <h3 className="mt-2 font-display text-2xl leading-snug sm:text-[1.75rem]">
              Bachelor of Science in Computer Science &amp; Engineering
            </h3>

            <div className="mt-8 rounded-[1rem] bg-sage-soft p-6">
              <div className="flex items-baseline justify-between">
                <span className="text-sm text-[#56625b]">Cumulative GPA</span>
                <span className="text-xs text-[#56625b]">out of 4.00</span>
              </div>
              <p className="mt-2 font-display text-5xl text-forest">3.63</p>
              <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-white/70">
                <div className="h-full w-[90.75%] rounded-full bg-sage" />
              </div>
            </div>
          </div>

          <div className="md:col-span-6 md:col-start-7">
            <p className="eyebrow">Core coursework</p>
            <ul className="mt-4 grid gap-x-6 sm:grid-cols-2">
              {courses.map((c) => (
                <li key={c} className="flex items-center gap-3 border-b border-border py-3 text-[15px]">
                  <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-sage-light" />
                  {c}
                </li>
              ))}
            </ul>
            <p className="mt-6 text-[15px] leading-relaxed text-muted-foreground">
              Along the way I built several university projects, including the Library Management System and the
              BiyeShaddi matchmaking platform.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
