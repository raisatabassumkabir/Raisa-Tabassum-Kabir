"use client";

import { useRef, useState } from "react";
import { ExternalLink, Github, TrendingUp } from "lucide-react";
import Link from "next/link";

const projects = [
  {
    name: "Library Management System",
    description: "A comprehensive full-stack system automating book borrowing, returning, and tracking. Features role-based access control for students and librarians, secure login, and dynamic dashboards with real-time updates.",
    link: null,
    tag: "University Project",
    tech: ["Java", "MySQL", "JSP/Servlets", "OOP"],
  },
  {
    name: "Responsive Portfolio Website",
    description: "A fully responsive, interactive personal portfolio website showcasing academic projects and skills. Features mobile-first design, smooth navigation, and SEO-friendly structure.",
    link: null,
    tag: "Personal Project",
    tech: ["HTML5", "CSS3", "JavaScript", "SEO"],
  },
  {
    name: "Dating Web Application",
    description: "Prototype matchmaking platform enabling user registration, profile management, and private messaging. Built with search-based matchmaking logic and secure database connectivity.",
    link: null,
    tag: "University Project",
    tech: ["HTML", "CSS", "JavaScript", "MySQL"],
  },
  {
    name: "Bangla Sign Language Research",
    description: "Research initiative focused on developing a dataset for Bangla Sign Language applications. Involved data collection, annotation, and feature extraction for gesture recognition models.",
    link: null,
    tag: "Research",
    tech: ["Image Processing", "Data Annotation", "Python"],
  },
];

function ProjectCard({ project }: { project: typeof projects[0] }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = cardRef.current;
    if (!card) return;

    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    setMousePos({ x, y });

    // Calculate rotation
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = ((y - centerY) / centerY) * -5;
    const rotateY = ((x - centerX) / centerX) * 5;

    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
  };

  const handleMouseLeave = () => {
    const card = cardRef.current;
    if (!card) return;
    card.style.transform = "perspective(1000px) rotateX(0) rotateY(0)";
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="group relative glass rounded-xl overflow-hidden transition-all duration-100"
      style={{
        transformStyle: "preserve-3d",
      }}
    >
      {/* Radial gradient that follows mouse */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-10"
        style={{
          background: `radial-gradient(circle at ${mousePos.x}px ${mousePos.y}px, rgba(255,255,255,0.1), transparent 40%)`,
        }}
      />

      <div className="relative p-6 h-full" style={{ transform: "translateZ(20px)" }}>
        {/* Tag */}
        <span className="inline-block text-xs font-mono text-primary uppercase tracking-wider mb-3">
          {project.tag}
        </span>

        {/* Header */}
        <h3 className="text-xl font-semibold mb-3">{project.name}</h3>

        {/* Description */}
        <p className="text-muted-foreground text-sm mb-4 line-clamp-3">
          {project.description}
        </p>

        {/* Link */}
        {project.link && (
          <Link
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center text-sm font-medium hover:text-primary transition-colors"
          >
            Explore System
            <svg className="w-4 h-4 ml-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </Link>
        )}

        {/* Tech Stack */}
        <div className="flex flex-wrap gap-2 mt-4">
          {project.tech.map((tech) => (
            <span
              key={tech}
              className="px-2 py-1 text-xs bg-muted/30 rounded text-muted-foreground"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

export function ProjectsSection() {
  return (
    <section id="projects" className="py-20 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            <span className="text-gradient">Deployed Units</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Selected works and production deployments
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6" style={{ perspective: "1000px" }}>
          {projects.map((project) => (
            <ProjectCard key={project.name} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
