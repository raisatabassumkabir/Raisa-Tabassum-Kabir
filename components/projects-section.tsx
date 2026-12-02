import Image from "next/image";
import { ArrowUpRight, Github } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";

type Project = {
  name: string;
  description: string;
  image: string;
  live: string | null;
  code: string | null;
  kind: string;
  tech: string[];
  note?: string;
};

const projects: Project[] = [
  {
    name: "ByteSpace",
    description:
      "A premium landing page for an ed-tech and design platform, built pixel-perfect from a Figma design, with tailored mobile and desktop layouts and floating 3D elements.",
    image: "/images/projects/bytespace.png",
    live: "https://byte-space-new-bay.vercel.app/",
    code: "https://github.com/raisatabassumkabir/ByteSpace-New",
    kind: "Front end · Figma to code",
    tech: ["React", "TypeScript", "Vite", "Tailwind CSS", "Figma"],
  },
  {
    name: "ThreadHaus",
    description:
      "A full-stack MERN e-commerce store with a product catalogue, shopping cart and secure checkout in a clean, responsive UI.",
    image: "/images/projects/threadhaus.png",
    live: "https://e-commerce-website-lime-eight.vercel.app/",
    code: "https://github.com/raisatabassumkabir/E-Commerce-Website",
    kind: "Full stack · E-commerce",
    tech: ["React", "Node.js", "Express", "MongoDB"],
  },
  {
    name: "Library Management System",
    description:
      "Automates borrowing, returns and tracking, with role-based dashboards for students and librarians, secure login and real-time inventory updates.",
    image: "/images/projects/library.png",
    live: "https://library-management-system-gz2u.onrender.com",
    code: null,
    kind: "Full stack · University project",
    tech: ["Java", "JSP / Servlets", "MySQL"],
    note: "Hosted on a free server, so the first load can take about 30 seconds.",
  },
  {
    name: "BiyeShaddi",
    description:
      "A matchmaking platform with user profiles, search-based recommendations and private messaging behind secure authentication.",
    image: "/images/projects/biye.png",
    live: null,
    code: "https://github.com/raisatabassumkabir/dating-application",
    kind: "Web app · University project",
    tech: ["HTML", "CSS", "JavaScript", "MySQL"],
  },
];

const happyWomen = {
  name: "Happy Women",
  tagline: "Your cycle, your data. Only yours.",
  description:
    "A period and pregnancy tracker for Android. It is built as a pnpm monorepo: an Expo / React Native app with sign-in, theming, multi-language support, a premium paywall and automated tests, sharing a typed API contract with a Django backend.",
  image: "/images/projects/happy-women.png",
  kind: "Mobile app · Android",
  tech: ["React Native", "Expo", "TypeScript", "NativeWind", "React Query", "Django"],
};

/** The mobile app, featured with a phone-style frame. */
function FeaturedApp() {
  return (
    <Reveal className="mb-8">
      <article className="soft-card grid gap-8 overflow-hidden p-3 md:grid-cols-12 md:items-center">
        <div className="relative flex justify-center overflow-hidden rounded-[1.25rem] bg-gradient-to-br from-[#f6ead9] via-[#f3eee6] to-[#e1e9e3] px-6 pb-0 pt-12 md:col-span-6 lg:col-span-5">
          <span className="absolute right-4 top-4 rounded-full bg-forest px-3 py-1 text-xs font-medium text-paper shadow-sm">
            Android app
          </span>
          <div className="w-[230px] translate-y-6 rounded-t-[2.4rem] bg-umber p-2.5 pb-0 shadow-[0_30px_60px_-28px_rgba(47,40,35,0.6)] sm:w-[250px]">
            <div className="relative overflow-hidden rounded-t-[1.9rem] bg-[#f6ecdb]">
              <span aria-hidden className="absolute left-1/2 top-2.5 z-10 h-1.5 w-14 -translate-x-1/2 rounded-full bg-umber/80" />
              <div className="relative aspect-[720/1000]">
                <Image
                  src={happyWomen.image}
                  alt="Happy Women sign-in screen: Welcome back, Your cycle, your data. Only yours."
                  fill
                  sizes="250px"
                  className="object-cover object-top"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="px-4 pb-5 md:col-span-6 md:px-6 md:pb-0 lg:col-span-7 lg:pr-10">
          <h3 className="font-display text-3xl">{happyWomen.name}</h3>
          <p className="mt-1 text-sm text-muted-foreground">{happyWomen.kind}</p>
          <p className="mt-4 font-display text-lg italic text-sage">&ldquo;{happyWomen.tagline}&rdquo;</p>
          <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-foreground/80">{happyWomen.description}</p>
          <ul className="mt-5 flex flex-wrap gap-1.5" aria-label="Technologies">
            {happyWomen.tech.map((t) => (
              <li key={t} className="rounded-full bg-muted px-2.5 py-1 text-xs text-muted-foreground">
                {t}
              </li>
            ))}
          </ul>
        </div>
      </article>
    </Reveal>
  );
}

const research = {
  name: "Bangla Sign Language Recognition",
  description:
    "Built an annotated dataset of 3,000+ images for Bangla Sign Language gesture recognition, applying image processing and feature extraction with OpenCV and Python.",
  tech: ["Python", "OpenCV", "Image Processing", "Data Annotation"],
};

/** Screenshot presented inside a laptop-style device frame. */
function DeviceFrame({ project }: { project: Project }) {
  const live = Boolean(project.live);
  return (
    <div className="relative overflow-hidden rounded-[1.25rem] bg-gradient-to-br from-[#efe6da] via-[#f3eee6] to-[#e1e9e3] px-6 pt-12 sm:px-10 sm:pt-14">
      <span
        className={`absolute right-4 top-4 rounded-full px-3 py-1 text-xs font-medium shadow-sm ${
          live ? "bg-forest text-paper" : "bg-white/85 text-forest"
        }`}
      >
        {live ? "Live" : "Completed"}
      </span>

      <div className="transition-transform duration-700 ease-[cubic-bezier(0.2,0.7,0.2,1)] group-hover:-translate-y-1.5">
        <div className="rounded-t-[14px] bg-umber px-2.5 shadow-[0_24px_50px_-24px_rgba(47,40,35,0.55)]">
          <div aria-hidden className="flex items-center gap-1.5 px-1.5 py-2.5">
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
        <div aria-hidden className="relative -mx-4 h-3 rounded-b-xl bg-gradient-to-b from-[#4a423c] to-[#2e2925] sm:-mx-6">
          <span className="absolute left-1/2 top-0 h-1.5 w-16 -translate-x-1/2 rounded-b-md bg-[#25211e]" />
        </div>
      </div>
    </div>
  );
}

export function ProjectsSection() {
  return (
    <section id="work" className="scroll-mt-20 bg-sand-deep py-24 md:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          title="Selected work"
          aside="A few highlights from 10+ projects, from Figma-perfect front ends to full-stack systems and applied research."
        />

        <FeaturedApp />

        <div className="grid gap-8 md:grid-cols-2">
          {projects.map((p, i) => (
            <Reveal key={p.name} delay={(i % 2) * 120} className="h-full">
              <article className="soft-card group relative flex h-full flex-col p-3 transition-shadow duration-500 hover:shadow-[0_30px_60px_-30px_rgba(47,58,53,0.35)]">
                <DeviceFrame project={p} />
                <div className="flex flex-1 flex-col px-4 pb-4 pt-6">
                  <h3 className="font-display text-2xl">
                    {p.live ? (
                      <a
                        href={p.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${p.name}, live site (opens in a new tab)`}
                        className="after:absolute after:inset-0 after:rounded-[1.25rem] after:content-[''] focus-visible:outline-none focus-visible:after:outline focus-visible:after:outline-2 focus-visible:after:outline-sage"
                      >
                        {p.name}
                      </a>
                    ) : (
                      p.name
                    )}
                  </h3>
                  <p className="mt-1 text-sm text-muted-foreground">{p.kind}</p>
                  <p className="mt-3 flex-1 text-[15px] leading-relaxed text-foreground/80">{p.description}</p>
                  {p.note && <p className="mt-3 text-xs text-muted-foreground">{p.note}</p>}

                  <ul className="mt-5 flex flex-wrap gap-1.5" aria-label="Technologies">
                    {p.tech.map((t) => (
                      <li key={t} className="rounded-full bg-muted px-2.5 py-1 text-xs text-muted-foreground">
                        {t}
                      </li>
                    ))}
                  </ul>

                  <div className="relative z-10 mt-6 flex flex-wrap gap-2">
                    {p.live && (
                      <a
                        href={p.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Open ${p.name} live site (opens in a new tab)`}
                        className="inline-flex min-h-11 items-center gap-1.5 rounded-full bg-sage px-4 text-sm font-medium text-white transition-colors hover:bg-forest"
                      >
                        Live site <ArrowUpRight size={15} />
                      </a>
                    )}
                    {p.code && (
                      <a
                        href={p.code}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`View ${p.name} source code on GitHub (opens in a new tab)`}
                        className="inline-flex min-h-11 items-center gap-1.5 rounded-full border border-input px-4 text-sm font-medium text-foreground transition-colors hover:border-sage hover:text-sage"
                      >
                        <Github size={15} /> Code
                      </a>
                    )}
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-8">
          <article className="grid gap-8 rounded-[1.25rem] bg-sage-soft p-8 sm:p-10 md:grid-cols-12 md:items-center">
            <div className="md:col-span-8">
              <h3 className="font-display text-2xl sm:text-3xl">{research.name}</h3>
              <p className="mt-1 text-sm text-sage-ink">Research project</p>
              <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-sage-ink">{research.description}</p>
              <ul className="mt-5 flex flex-wrap gap-1.5" aria-label="Technologies">
                {research.tech.map((t) => (
                  <li key={t} className="rounded-full bg-white/75 px-2.5 py-1 text-xs text-sage-ink">
                    {t}
                  </li>
                ))}
              </ul>
            </div>
            <div className="md:col-span-4 md:text-right">
              <p className="font-display text-6xl text-forest">3,000+</p>
              <p className="mt-1 text-sm text-sage-ink">annotated gesture images</p>
            </div>
          </article>
        </Reveal>
      </div>
    </section>
  );
}
