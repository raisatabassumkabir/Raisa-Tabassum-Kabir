"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";

const navLinks = [
  { href: "/#about", label: "About" },
  { href: "/#work", label: "Work" },
  { href: "/#skills", label: "Skills" },
  { href: "/#education", label: "Education" },
];

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const onDark = false;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-500",
        scrolled || isOpen ? "bg-background/85 shadow-[0_1px_0_var(--color-border)] backdrop-blur-xl" : "bg-transparent"
      )}
    >
      <nav className="mx-auto flex h-[72px] max-w-6xl items-center justify-between px-6">
        <Link
          href="/"
          onClick={() => setIsOpen(false)}
          className={cn("font-display text-xl tracking-tight", onDark ? "text-paper" : "text-foreground")}
        >
          Raisa Tabassum <span className={onDark ? "text-sage-light" : "text-sage"}>Kabir</span>
        </Link>

        <div className="hidden items-center gap-9 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "text-[15px] transition-colors",
                onDark ? "text-paper/70 hover:text-paper" : "text-muted-foreground hover:text-foreground"
              )}
            >
              {link.label}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <Link
            href="/meet"
            className={cn(
              "hidden rounded-full px-5 py-2.5 text-sm font-medium transition-colors sm:inline-flex",
              onDark ? "bg-paper text-forest hover:bg-sage-soft" : "bg-sage text-white hover:bg-forest"
            )}
          >
            Book a call
          </Link>
          <button
            className={cn("grid h-10 w-10 place-items-center rounded-full md:hidden", onDark && "text-paper")}
            onClick={() => setIsOpen((v) => !v)}
            aria-label="Toggle menu"
            aria-expanded={isOpen}
          >
            {isOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      {isOpen && (
        <div className="animate-fade-in px-6 pb-6 md:hidden">
          {[...navLinks, { href: "/meet", label: "Book a call" }].map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="block border-b border-border py-4 font-display text-2xl"
            >
              {link.label}
            </Link>
          ))}
        </div>
      )}
    </header>
  );
}
