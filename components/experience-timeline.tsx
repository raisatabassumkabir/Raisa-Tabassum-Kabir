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
    <section id="education" className="scroll-mt-24 py-28 md:py-36">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          index="04"
          label="Education"
          title={
            <>
              Where the <em className="text-primary">foundations</em> were laid.
            </>
          }
        />

        <Reveal className="grid gap-10 border-t border-border pt-10 md:grid-cols-12">
          <div className="md:col-span-4">
            <p className="eyebrow">Southeast University</p>
            <p className="mt-2 text-sm text-muted-foreground">Dhaka, Bangladesh</p>
          </div>
          <div className="md:col-span-8">
            <h3 className="font-display text-2xl leading-tight sm:text-3xl">
              Bachelor of Science in Computer Science &amp; Engineering
            </h3>
            <div className="mt-6 inline-flex items-baseline gap-3 rounded-full bg-card px-5 py-2.5 border border-border">
              <span className="eyebrow">CGPA</span>
              <span className="font-display text-xl">3.63</span>
              <span className="text-sm text-muted-foreground">/ 4.00</span>
            </div>
            <p className="mt-8 eyebrow">Core coursework</p>
            <ul className="mt-4 grid gap-x-8 sm:grid-cols-2">
              {courses.map((c) => (
                <li key={c} className="flex items-center gap-3 border-b border-border py-3 text-[15px]">
                  <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                  {c}
                </li>
              ))}
            </ul>
            <p className="mt-8 leading-relaxed text-muted-foreground">
              Completed several university projects along the way, including the Library Management System and the
              BiyeShaddi matchmaking platform.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
