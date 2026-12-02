import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";

const groups = [
  { title: "Languages", items: ["Java", "JavaScript", "TypeScript", "Python", "HTML5", "CSS3"] },
  { title: "Frameworks", items: ["Spring Boot", "Spring Security", "React", "Node.js", "Express", "Tailwind CSS"] },
  { title: "Databases", items: ["MySQL", "MongoDB", "Supabase"] },
  { title: "Concepts", items: ["OOP", "Data Structures & Algorithms", "Database Design", "Image Processing"] },
  { title: "Tools", items: ["Git & GitHub", "Figma", "Vite", "Maven", "Gradle", "IntelliJ IDEA", "VS Code"] },
];

export function TechStack() {
  return (
    <section id="skills" className="scroll-mt-20 py-28 md:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          index="03"
          label="Skills"
          title={
            <>
              A toolkit built on <em>fundamentals.</em>
            </>
          }
          aside="Java and the Spring ecosystem are home base, and I'm just as comfortable shipping the React front end."
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {groups.map((g, i) => (
            <Reveal
              key={g.title}
              delay={i * 70}
              className={`soft-card spotlight p-7 ${i === 0 ? "lg:row-span-1" : ""}`}
            >
              <div className="flex items-baseline justify-between">
                <h3 className="font-display text-xl">{g.title}</h3>
                <span className="text-xs text-muted-foreground">{g.items.length}</span>
              </div>
              <ul className="mt-5 space-y-2.5">
                {g.items.map((item) => (
                  <li key={item} className="flex items-center gap-3 text-[15px] text-foreground/85">
                    <span className="h-1.5 w-1.5 rounded-full bg-sage-light" />
                    {item}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
          <Reveal delay={350} className="flex flex-col justify-between rounded-[1.25rem] bg-forest p-7 text-paper">
            <p className="eyebrow !text-sage-light">Working together</p>
            <div>
              <p className="mt-6 font-display text-xl leading-snug">Have a project or role in mind? I&apos;d love to hear about it.</p>
              <a
                href="/meet"
                className="mt-6 inline-flex rounded-full bg-paper px-5 py-2.5 text-sm font-medium text-forest transition-colors hover:bg-sage-soft"
              >
                Book a call
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
