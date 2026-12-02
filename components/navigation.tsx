"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";

const navLinks = [
  { id: "work", label: "Work" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
];

export function Navigation({ cvUrl }: { cvUrl: string | null }) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<string | null>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const pathname = usePathname();
  const onHome = pathname === "/";
  const bookHref = onHome ? "#contact" : "/meet";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Scroll-spy: highlight the section currently in view.
  useEffect(() => {
    if (!onHome) {
      setActive(null);
      return;
    }
    const sections = navLinks
      .map((l) => document.getElementById(l.id))
      .filter((el): el is HTMLElement => Boolean(el));
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActive(visible.target.id);
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: [0, 0.25, 0.5] }
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, [onHome]);

  // Esc closes the mobile menu and returns focus to its toggle.
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsOpen(false);
        toggleRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen]);

  const href = (id: string) => (onHome ? `#${id}` : `/#${id}`);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow] duration-500",
        scrolled || isOpen ? "bg-background/90 shadow-[0_1px_0_var(--color-border)] backdrop-blur-xl" : "bg-transparent"
      )}
    >
      <nav aria-label="Main" className="mx-auto flex h-[72px] max-w-6xl items-center justify-between gap-3 px-4 sm:px-6">
        <Link href="/" onClick={() => setIsOpen(false)} className="whitespace-nowrap font-display text-[17px] tracking-tight sm:text-xl">
          Raisa Tabassum <span className="text-sage">Kabir</span>
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => {
            const current = active === link.id;
            return (
              <a
                key={link.id}
                href={href(link.id)}
                aria-current={current ? "true" : undefined}
                className={cn(
                  "relative py-1 text-[15px] transition-colors",
                  current ? "text-foreground" : "text-muted-foreground hover:text-foreground"
                )}
              >
                {link.label}
                <span
                  aria-hidden
                  className={cn(
                    "absolute -bottom-0.5 left-0 h-px bg-sage transition-all duration-300",
                    current ? "w-full" : "w-0"
                  )}
                />
              </a>
            );
          })}
        </div>

        <div className="flex items-center gap-2">
          {cvUrl && (
            <a
              href={cvUrl}
              download
              className="hidden rounded-full px-4 py-2.5 text-sm font-medium text-sage transition-colors hover:bg-sage-soft lg:inline-flex"
            >
              Resume
            </a>
          )}
          <a
            href={bookHref}
            className="inline-flex whitespace-nowrap rounded-full bg-sage px-3.5 py-2.5 text-[13px] font-medium text-white transition-colors hover:bg-forest sm:px-5 sm:text-sm"
          >
            Book a call
          </a>
          <button
            ref={toggleRef}
            className="grid h-11 w-11 place-items-center rounded-full md:hidden"
            onClick={() => setIsOpen((v) => !v)}
            aria-label={isOpen ? "Close menu" : "Open menu"}
            aria-expanded={isOpen}
            aria-controls="mobile-menu"
          >
            {isOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      {isOpen && (
        <div id="mobile-menu" className="animate-fade-in px-6 pb-6 md:hidden">
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={href(link.id)}
              onClick={() => setIsOpen(false)}
              className="block border-b border-border py-4 font-display text-2xl"
            >
              {link.label}
            </a>
          ))}
          {cvUrl && (
            <a href={cvUrl} download className="block py-4 font-display text-2xl text-sage">
              Download resume
            </a>
          )}
        </div>
      )}
    </header>
  );
}
