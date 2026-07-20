"use client";

import { useMemo } from "react";
import { cn } from "@/lib/utils";

const originalTech = [
  "Java",
  "JavaScript",
  "Python",
  "HTML5",
  "CSS3",
  "React",
  "Node.js",
  "Express",
  "Spring Boot",
  "MySQL",
  "MongoDB",
  "Git",
  "Maven",
  "Spring Security",
];

const techCategories = {
  languages: {
    title: "Languages",
    items: ["Java", "JavaScript", "Python", "HTML5", "CSS3"],
  },
  frameworks: {
    title: "Frameworks & Libraries",
    items: ["React", "Express", "Node.js", "Spring Boot", "Spring Security", "Maven", "Gradle"],
  },
  databases: {
    title: "Databases",
    items: ["MySQL", "MongoDB"],
  },
  concepts: {
    title: "Concepts",
    items: ["OOP", "Data Structures & Algorithms", "Database Design"],
  },
  tools: {
    title: "Tools & Others",
    items: ["Git/GitHub", "VS Code", "IntelliJ IDEA", "Image Processing"],
  },
};

const displayTech = [...originalTech, ...originalTech]; // Duplicate for seamless scroll

export function TechStack() {
  return (
    <section className="py-20 border-y border-border/50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
          <span className="text-gradient">Tech Stack</span>
        </h2>
        <p className="text-muted-foreground text-center mb-12 max-w-2xl mx-auto">
          Technologies I use to build scalable, reliable systems
        </p>

        {/* Scrolling Marquee */}
        <div className="relative overflow-hidden mb-16">
          <div className="flex animate-scroll whitespace-nowrap">
            {displayTech.map((tech, index) => (
              <div
                key={`${tech}-${index}`}
                className="inline-flex items-center px-6 py-3 mx-2 glass rounded-full"
              >
                <span className="text-sm font-medium text-muted-foreground opacity-70 hover:opacity-100 transition-opacity">
                  {tech}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Grid Display by Category */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {Object.entries(techCategories).map(([key, category]) => (
            <div
              key={key}
              className="glass p-6 rounded-xl hover:glow-hover transition-all"
            >
              <h3 className="font-semibold mb-4 text-primary">{category.title}</h3>
              <div className="flex flex-wrap gap-2">
                {category.items.map((item) => (
                  <span
                    key={item}
                    className="px-3 py-1 text-xs bg-muted/50 rounded-full text-muted-foreground"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
