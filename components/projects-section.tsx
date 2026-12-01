import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { cn } from "@/lib/utils";

type Project = {
  name: string;
  description: string;
  image: string | null;
  link: string | null;
  tag: string;
  year?: string;
  tech: string[];
};

const projects: Project[] = [
  {
    name: "ThreadHaus",
    description:
      "A full-stack MERN e-commerce store with a product catalogue, shopping cart and secure checkout, wrapped in a clean, responsive UI for curated clothing collections.",
    image: "/images/projects/threadhaus.png",
    link: "https://e-commerce-website-lime-eight.vercel.app/",
    tag: "E-commerce · Personal",
    tech: ["React", "Node.js", "Express", "MongoDB", "Tailwind CSS"],
  },
  {
    name: "Library Management System",
    description:
      "Automates borrowing, returns and tracking, with role-based dashboards for students and librarians, secure login and real-time inventory updates.",
    image: "/images/projects/library.png",
    link: "https://library-management-system-gz2u.onrender.com",
    tag: "Full Stack · University",
    tech: ["Java", "JSP / Servlets", "MySQL", "OOP"],
  },
  {
    name: "BiyeShaddi — Matchmaking Platform",
    description:
      "A matchmaking web app with user profiles, search-based recommendations and private messaging, backed by secure authentication.",
    image: "/images/projects/biye.png",
    link: null,
    tag: "Web App · University",
    tech: ["HTML", "CSS", "JavaScript", "MySQL"],
  },
  {
    name: "ByteSpace",
    description:
      "A premium landing page for an ed-tech and design platform, built pixel-perfect from a Figma design. Fully responsive with tailored mobile and desktop layouts, floating 3D elements and interactive hover states.",
    image: "/images/projects/bytespace.png",
    link: "https://byte-space-new-bay.vercel.app/",
    tag: "Frontend · Figma to Code",
    tech: ["React", "TypeScript", "Vite", "Tailwind CSS", "Figma"],
  },
];

const research = {
  name: "Bangla Sign Language Recognition",
  description:
    "Built an annotated dataset of 3,000+ images for Bangla Sign Language gesture recognition, applying image processing and feature extraction techniques with OpenCV and Python.",
  tech: ["Python", "OpenCV", "Image Processing", "Data Annotation"],
};

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const Wrapper = project.link ? "a" : "div";
  return (
    <Reveal delay={(index % 2) * 120}>
      <Wrapper
        {...(project.link ? { href: project.link, target: "_blank", rel: "noopener noreferrer" } : {})}
        className={cn("group block", project.link && "cursor-pointer")}
      >
        <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-border bg-muted">
          {project.image && (
            <Image
              src={project.image}
              alt={`${project.name} screenshot`}
              fill
              sizes="(min-width: 768px) 50vw, 100vw"
              className="object-cover object-top transition-transform duration-[1.2s] ease-[cubic-bezier(0.2,0.7,0.2,1)] group-hover:scale-[1.04]"
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-ink/25 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
          {project.link && (
            <span className="absolute right-5 top-5 grid h-12 w-12 scale-75 place-items-center rounded-full bg-paper text-ink opacity-0 shadow-lg transition-all duration-500 group-hover:scale-100 group-hover:opacity-100">
              <ArrowUpRight size={20} />
            </span>
          )}
        </div>

        <div className="mt-6 flex items-start justify-between gap-6">
          <div>
            <p className="eyebrow">{project.tag}</p>
            <h3 className="mt-2 font-display text-2xl leading-tight transition-colors group-hover:text-primary">
              {project.name}
            </h3>
          </div>
          <span className="mt-1 font-mono text-sm text-muted-foreground">0{index + 1}</span>
        </div>
        <p className="mt-3 max-w-xl leading-relaxed text-muted-foreground">{project.description}</p>
        <div className="mt-5 flex flex-wrap items-center gap-2">
          {project.tech.map((t) => (
            <span key={t} className="rounded-full border border-border px-3 py-1 text-xs text-foreground/70">
              {t}
            </span>
          ))}
          {project.link && (
            <span className="ml-auto inline-flex items-center gap-1 text-sm font-medium underline decoration-foreground/20 underline-offset-4 group-hover:decoration-primary">
              Visit live site <ArrowUpRight size={14} />
            </span>
          )}
        </div>
      </Wrapper>
    </Reveal>
  );
}

export function ProjectsSection() {
  return (
    <section id="work" className="scroll-mt-24 py-28 md:py-36">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          index="02"
          label="Selected work"
          title={
            <>
              Things I&apos;ve <em className="text-primary">built</em>.
            </>
          }
          aside="A mix of personal and university projects, from production-style web apps to applied research."
        />

        <div className="grid gap-x-10 gap-y-16 md:grid-cols-2">
          {projects.map((p, i) => (
            <div key={p.name}>
              <ProjectCard project={p} index={i} />
            </div>
          ))}
        </div>

        <Reveal className="mt-24">
          <div className="relative overflow-hidden rounded-2xl bg-secondary p-8 text-white sm:p-12">
            <div aria-hidden className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-primary/40 blur-3xl" />
            <div className="relative grid gap-10 md:grid-cols-12 md:items-end">
              <div className="md:col-span-7">
                <p className="eyebrow text-white/60">Research · 05</p>
                <h3 className="mt-3 font-display text-3xl leading-tight sm:text-4xl">{research.name}</h3>
                <p className="mt-4 max-w-xl leading-relaxed text-white/75">{research.description}</p>
                <div className="mt-6 flex flex-wrap gap-2">
                  {research.tech.map((t) => (
                    <span key={t} className="rounded-full border border-white/20 px-3 py-1 text-xs text-white/80">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
              <div className="md:col-span-4 md:col-start-9 md:text-right">
                <p className="font-display text-[clamp(3.5rem,7vw,5.5rem)] leading-none">3,000+</p>
                <p className="mt-2 text-sm text-white/60">annotated gesture images</p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
