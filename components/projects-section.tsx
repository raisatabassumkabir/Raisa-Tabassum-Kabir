import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";

type Project = {
  name: string;
  description: string;
  image: string;
  link: string | null;
  tag: string;
  tech: string[];
};

const projects: Project[] = [
  {
    name: "ByteSpace",
    description:
      "A premium landing page for an ed-tech and design platform, built pixel-perfect from a Figma design, with tailored mobile and desktop layouts and floating 3D elements.",
    image: "/images/projects/bytespace.png",
    link: "https://byte-space-new-bay.vercel.app/",
    tag: "Frontend · Figma to code",
    tech: ["React", "TypeScript", "Vite", "Tailwind CSS", "Figma"],
  },
  {
    name: "ThreadHaus",
    description:
      "A full-stack MERN e-commerce store with a product catalogue, shopping cart and secure checkout in a clean, responsive UI.",
    image: "/images/projects/threadhaus.png",
    link: "https://e-commerce-website-lime-eight.vercel.app/",
    tag: "E-commerce · Full stack",
    tech: ["React", "Node.js", "Express", "MongoDB"],
  },
  {
    name: "Library Management System",
    description:
      "Automates borrowing, returns and tracking, with role-based dashboards for students and librarians and real-time inventory.",
    image: "/images/projects/library.png",
    link: "https://library-management-system-gz2u.onrender.com",
    tag: "Full stack · University",
    tech: ["Java", "JSP / Servlets", "MySQL"],
  },
  {
    name: "BiyeShaddi",
    description:
      "A matchmaking platform with user profiles, search-based recommendations and private messaging behind secure authentication.",
    image: "/images/projects/biye.png",
    link: null,
    tag: "Web app · University",
    tech: ["HTML", "CSS", "JavaScript", "MySQL"],
  },
];

const research = {
  name: "Bangla Sign Language Recognition",
  description:
    "Built an annotated dataset of 3,000+ images for Bangla Sign Language gesture recognition, applying image processing and feature extraction with OpenCV and Python.",
  tech: ["Python", "OpenCV", "Image Processing", "Data Annotation"],
};

/** Screenshot presented inside a laptop-style device frame. */
function DeviceFrame({ project }: { project: Project }) {
  const live = Boolean(project.link);
  return (
    <div className="relative overflow-hidden rounded-[1.25rem] bg-gradient-to-br from-[#efe6da] via-[#f3eee6] to-[#e1e9e3] px-6 pb-0 pt-12 sm:px-10 sm:pt-14">
      <span
        className={`absolute right-4 top-4 rounded-full px-3 py-1 text-xs font-medium shadow-sm ${
          live ? "bg-forest text-paper" : "bg-white/80 text-forest"
        }`}
      >
        {live ? "Live" : "Completed"}
      </span>

      <div className="transition-transform duration-700 ease-[cubic-bezier(0.2,0.7,0.2,1)] group-hover:-translate-y-1.5">
        {/* Screen */}
        <div className="rounded-t-[14px] bg-[#3b342f] px-2.5 pt-0 shadow-[0_24px_50px_-24px_rgba(47,40,35,0.55)]">
          <div className="flex items-center gap-1.5 px-1.5 py-2.5">
            <span className="h-2 w-2 rounded-full bg-white/35" />
            <span className="h-2 w-2 rounded-full bg-white/35" />
            <span className="h-2 w-2 rounded-full bg-white/35" />
          </div>
          <div className="relative aspect-[16/10] overflow-hidden rounded-t-[6px] bg-white">
            <Image
              src={project.image}
              alt={`${project.name} screenshot`}
              fill
              sizes="(min-width: 768px) 520px, 90vw"
              className="object-cover object-top transition-transform duration-[1.4s] ease-out group-hover:scale-[1.03]"
            />
          </div>
        </div>
        {/* Laptop base */}
        <div className="relative -mx-4 h-3 rounded-b-xl bg-gradient-to-b from-[#4a423c] to-[#2e2925] sm:-mx-6">
          <span className="absolute left-1/2 top-0 h-1.5 w-16 -translate-x-1/2 rounded-b-md bg-[#25211e]" />
        </div>
      </div>
    </div>
  );
}

function linkProps(link: string | null) {
  return link ? { href: link, target: "_blank", rel: "noopener noreferrer" } : {};
}

export function ProjectsSection() {
  return (
    <section id="work" className="scroll-mt-20 bg-[#f4efe7] py-28 md:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          index="02"
          label="Selected work"
          title={
            <>
              A few things I&apos;ve <em>built.</em>
            </>
          }
          aside="From Figma-perfect front ends to full-stack systems and applied research."
        />

        <div className="grid gap-8 md:grid-cols-2">
          {projects.map((p, i) => {
            const Tag = p.link ? "a" : "div";
            return (
              <Reveal key={p.name} delay={(i % 2) * 120} className="h-full">
                <Tag
                  {...linkProps(p.link)}
                  className="soft-card group flex h-full flex-col p-3 transition-shadow duration-500 hover:shadow-[0_30px_60px_-30px_rgba(47,58,53,0.35)]"
                >
                  <DeviceFrame project={p} />
                  <div className="flex flex-1 flex-col px-4 pb-4 pt-6">
                    <p className="text-xs text-muted-foreground">{p.tag}</p>
                    <h3 className="mt-1.5 flex items-start justify-between gap-3 font-display text-2xl">
                      {p.name}
                      {p.link && (
                        <span className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-full border border-border text-sage transition-colors group-hover:border-sage group-hover:bg-sage group-hover:text-white">
                          <ArrowUpRight size={16} />
                        </span>
                      )}
                    </h3>
                    <p className="mt-2 flex-1 text-[15px] leading-relaxed text-muted-foreground">{p.description}</p>
                    <div className="mt-5 flex flex-wrap gap-1.5">
                      {p.tech.map((t) => (
                        <span key={t} className="rounded-full bg-muted px-2.5 py-1 text-xs text-muted-foreground">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </Tag>
              </Reveal>
            );
          })}
        </div>

        {/* Research */}
        <Reveal className="mt-8">
          <div className="grid gap-8 rounded-[1.25rem] bg-sage-soft p-8 sm:p-10 md:grid-cols-12 md:items-center">
            <div className="md:col-span-8">
              <p className="eyebrow">Research</p>
              <h3 className="mt-3 font-display text-2xl sm:text-3xl">{research.name}</h3>
              <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-[#56625b]">{research.description}</p>
              <div className="mt-5 flex flex-wrap gap-1.5">
                {research.tech.map((t) => (
                  <span key={t} className="rounded-full bg-white/70 px-2.5 py-1 text-xs text-[#56625b]">
                    {t}
                  </span>
                ))}
              </div>
            </div>
            <div className="md:col-span-4 md:text-right">
              <p className="font-display text-6xl text-forest">3,000+</p>
              <p className="mt-1 text-sm text-[#56625b]">annotated gesture images</p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
