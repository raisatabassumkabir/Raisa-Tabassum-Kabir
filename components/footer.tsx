import { site } from "@/lib/site";

const links = [
  { name: "GitHub", href: site.github },
  { name: "LinkedIn", href: site.linkedin },
  { name: "Email", href: `mailto:${site.email}` },
];

export function Footer() {
  return (
    <footer className="bg-ink text-paper">
      <div className="mx-auto max-w-6xl px-6 pb-10 pt-6">
        <div className="flex flex-col gap-6 border-t border-white/10 pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-white/50">
            © {new Date().getFullYear()} {site.name} · {site.location}
          </p>
          <div className="flex flex-wrap gap-6 text-sm">
            {links.map((l) => (
              <a
                key={l.name}
                href={l.href}
                target={l.href.startsWith("http") ? "_blank" : undefined}
                rel="noopener noreferrer"
                className="text-white/60 transition-colors hover:text-white"
              >
                {l.name}
              </a>
            ))}
            <a href="#" className="text-white/60 transition-colors hover:text-white">
              Back to top ↑
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
