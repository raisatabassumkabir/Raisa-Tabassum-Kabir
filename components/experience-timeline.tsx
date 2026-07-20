"use client";

import { Briefcase, Calendar } from "lucide-react";

const experiences = [
  {
    company: "Southeast University",
    role: "Bachelor of Science in Computer Science and Engineering",
    period: "Dhaka, Bangladesh",
    achievements: [
      "CGPA: 3.63 / 4.00",
      "Core Courses: Discrete Mathematics, Data Structures & Algorithms, Object-Oriented Programming, Operating Systems, Database Management, Java, and Advanced Java.",
      "Completed multiple university projects including Library Management System and Dating Web Application.",
    ],
    tech: ["Java", "DSA", "OOP", "DBMS", "OS"],
  },
];

export function ExperienceTimeline() {
  return (
    <section id="experience" className="py-20 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            <span className="text-gradient">Education</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Academic background and qualifications
          </p>
        </div>

        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-4 sm:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-primary via-secondary to-accent" />

          {/* Timeline Items */}
          <div className="space-y-12">
            {experiences.map((exp, index) => (
              <div
                key={index}
                className={`relative flex flex-col sm:flex-row gap-6 ${index % 2 === 0 ? "sm:flex-row" : "sm:flex-row-reverse"
                  }`}
              >
                {/* Dot */}
                <div className="absolute left-4 sm:left-1/2 w-4 h-4 -translate-x-1/2 rounded-full bg-primary shadow-lg shadow-primary/50 z-10 top-6" />

                {/* Content Card */}
                <div className="ml-12 sm:ml-0 sm:w-1/2">
                  <div className="glass p-6 rounded-xl hover:glow-hover transition-all">
                    {/* Header */}
                    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-4">
                      <div>
                        <h3 className="text-xl font-semibold text-foreground">
                          {exp.role}
                        </h3>
                        <p className="text-primary font-medium">{exp.company}</p>
                      </div>
                      <div className="flex items-center gap-1 text-sm text-muted-foreground">
                        <Calendar size={14} />
                        <span>{exp.period}</span>
                      </div>
                    </div>

                    {/* Achievements */}
                    <ul className="space-y-2 mb-4">
                      {exp.achievements.map((achievement, i) => (
                        <li
                          key={i}
                          className="flex items-start gap-2 text-sm text-muted-foreground"
                        >
                          <span className="text-accent mt-1">▹</span>
                          <span>{achievement}</span>
                        </li>
                      ))}
                    </ul>

                    {/* Tech Stack */}
                    <div className="flex flex-wrap gap-2">
                      {exp.tech.map((tech) => (
                        <span
                          key={tech}
                          className="px-2 py-1 text-xs bg-primary/10 text-primary rounded-full"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Spacer for alternating layout */}
                <div className="hidden sm:block sm:w-1/2" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
