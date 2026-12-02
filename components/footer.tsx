import { site } from "@/lib/site";

const links = [
  { name: "GitHub", href: site.github },
  { name: "LinkedIn", href: site.linkedin },
  { name: "Email", href: `mailto:${site.email}` },
];

export function Footer() {
  return (
    <footer>
      <div className="mx-auto max-w-6xl px-6 pb-10">
        <div className="flex flex-col gap-5 border-t border-border pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-muted-foreground">
            <span className="font-display text-base text-foreground">Raisa Tabassum Kabir</span> · © {new Date().getFullYear()} ·{" "}
            {site.location}
          </p>
          <div className="flex flex-wrap gap-6 text-sm">
            {links.map((l) => (
              <a
                key={l.name}
                href={l.href}
                target={l.href.startsWith("http") ? "_blank" : undefined}
                rel="noopener noreferrer"
                className="text-muted-foreground transition-colors hover:text-sage"
              >
                {l.name}
              </a>
            ))}
            <a href="#" className="text-muted-foreground transition-colors hover:text-sage">
              Back to top ↑
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
