import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";

const groups = [
  { title: "Languages", items: ["Java", "JavaScript", "TypeScript", "Python", "HTML5", "CSS3"] },
  { title: "Frameworks", items: ["Spring Boot", "Spring Security", "React", "React Native", "Expo", "Node.js", "Express", "Django", "Tailwind CSS"] },
  { title: "Databases", items: ["MySQL", "MongoDB", "Supabase"] },
  { title: "Foundations", items: ["Object-oriented programming", "Data structures & algorithms", "Database design", "Image processing"] },
  { title: "Tools", items: ["Git & GitHub", "Figma", "Vite", "Maven", "Gradle", "IntelliJ IDEA", "VS Code"] },
];

export function TechStack() {
  return (
    <section id="skills" className="scroll-mt-20 py-24 md:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          title="Skills"
          aside="Java and the Spring ecosystem are home base, and I'm just as comfortable shipping the React front end."
        />

        <Reveal>
          <dl className="soft-card divide-y divide-border px-6 sm:px-8">
            {groups.map((g) => (
              <div key={g.title} className="grid gap-2 py-6 md:grid-cols-12 md:items-baseline md:gap-6">
                <dt className="font-display text-xl md:col-span-3">{g.title}</dt>
                <dd className="text-[16px] leading-relaxed text-foreground/85 md:col-span-9">
                  {g.items.map((item, i) => (
                    <span key={item}>
                      {item}
                      {i < g.items.length - 1 && (
                        <span aria-hidden className="px-2.5 text-sage-light">
                          ·
                        </span>
                      )}
                    </span>
                  ))}
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
