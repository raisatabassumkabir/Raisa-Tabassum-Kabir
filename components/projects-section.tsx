"use client";

import { useRef, useState } from "react";
import { ExternalLink, Github, TrendingUp } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const projects = [
  {
    name: "ThreadHaus - E-commerce Store",
    description: "Full-stack MERN e-commerce application featuring a product catalog, shopping cart, and secure checkout. Built with a modern, responsive UI showcasing curated clothing collections.",
    image: "/images/projects/threadhaus.png",
    link: "https://e-commerce-website-lime-eight.vercel.app/",
    tag: "Personal Project",
    tech: ["React", "Node.js", "Express", "MongoDB", "Tailwind CSS"],
  },
  {
    name: "Library Management System",
    description: "Full-stack system for automating book borrowing, returning, and tracking. Includes role-based dashboards for students and librarians with secure login and real-time inventory updates.",
    image: "/images/projects/library.png",
    link: "https://library-management-system-gz2u.onrender.com",
    tag: "University Project",
    tech: ["Java", "MySQL", "JSP/Servlets", "OOP"],
  },
  {
    name: "Responsive Portfolio Website",
    description: "Interactive personal portfolio built with a mobile-first approach. Showcases projects and skills with smooth scroll animations, responsive layouts, and an SEO-optimized structure.",
    image: "/images/projects/portfolio.png",
    link: null,
    tag: "Personal Project",
    tech: ["HTML5", "CSS3", "JavaScript", "SEO"],
  },
  {
    name: "Dating Web Application",
    description: "Matchmaking platform featuring user profiles, search-based recommendations, and private messaging. Built with secure authentication, real-time chat via WebSockets, and MongoDB integration.",
    image: "/images/projects/biye.png",
    link: null,
    tag: "University Project",
    tech: ["HTML", "CSS", "JavaScript", "MySQL"],
  },
  {
    name: "Bangla Sign Language Research",
    description: "Developed an annotated dataset of 3,000+ images for Bangla Sign Language gesture recognition. Applied image processing and feature extraction techniques using OpenCV and Python.",
    image: null,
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

      {/* Project Screenshot */}
      {project.image && (
        <div className="relative w-full aspect-video overflow-hidden">
          <Image
            src={project.image}
            alt={`${project.name} screenshot`}
            fill
            className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
        </div>
      )}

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
            <span className="text-gradient">My Projects</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            A collection of my academic and personal projects
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 items-start" style={{ perspective: "1000px" }}>
          {projects.map((project) => (
            <ProjectCard key={project.name} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
