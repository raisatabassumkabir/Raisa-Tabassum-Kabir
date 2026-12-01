import { Code2, Database, Layers, Lightbulb, Wrench } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { cn } from "@/lib/utils";

const groups = [
  {
    title: "Languages",
    icon: Code2,
    items: ["Java", "JavaScript", "TypeScript", "Python", "HTML5", "CSS3"],
    className: "md:col-span-7",
    featured: true,
  },
  {
    title: "Databases",
    icon: Database,
    items: ["MySQL", "MongoDB", "Supabase"],
    className: "md:col-span-5",
  },
  {
    title: "Frameworks & libraries",
    icon: Layers,
    items: ["Spring Boot", "Spring Security", "React", "Node.js", "Express", "Tailwind CSS"],
    className: "md:col-span-5",
  },
  {
    title: "Concepts",
    icon: Lightbulb,
    items: ["Object-Oriented Programming", "Data Structures & Algorithms", "Database Design", "Image Processing"],
    className: "md:col-span-4",
  },
  {
    title: "Tools",
    icon: Wrench,
    items: ["Git & GitHub", "Figma", "Vite", "Maven", "Gradle", "IntelliJ IDEA", "VS Code"],
    className: "md:col-span-3",
  },
];

export function TechStack() {
  return (
    <section id="skills" className="scroll-mt-24 bg-card py-28 md:py-36">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          index="03"
          label="Skills"
          title={
            <>
              A toolkit built on <em className="text-primary">fundamentals</em>.
            </>
          }
          aside="Java and the Spring ecosystem are home base, and I'm just as comfortable shipping the React front end."
        />

        <div className="grid gap-4 md:grid-cols-12">
          {groups.map((g, i) => {
            const Icon = g.icon;
            return (
              <Reveal
                key={g.title}
                delay={i * 80}
                className={cn(
                  "spotlight flex flex-col justify-between overflow-hidden rounded-2xl border p-7 transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_20px_40px_-24px_rgba(15,23,42,0.3)]",
                  g.featured ? "border-transparent bg-ink text-paper" : "border-border bg-background",
                  g.className
                )}
              >
                <div className="flex items-center justify-between">
                  <h3 className={cn("eyebrow", g.featured && "text-white/60")}>{g.title}</h3>
                  <Icon size={18} className={g.featured ? "text-blue-400" : "text-muted-foreground"} />
                </div>
                {g.featured ? (
                  <p className="mt-10 font-display text-[clamp(1.75rem,3vw,2.5rem)] leading-[1.15]">
                    {g.items.map((item, idx) => (
                      <span key={item}>
                        <span className={idx === 0 ? "text-blue-400" : ""}>{item}</span>
                        {idx < g.items.length - 1 && <span className="text-white/25"> / </span>}
                      </span>
                    ))}
                  </p>
                ) : (
                  <div className="mt-10 flex flex-wrap gap-2">
                    {g.items.map((item) => (
                      <span key={item} className="rounded-full bg-muted px-3.5 py-1.5 text-sm">
                        {item}
                      </span>
                    ))}
                  </div>
                )}
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
