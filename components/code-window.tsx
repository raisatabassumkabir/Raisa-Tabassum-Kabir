"use client";

import { useEffect, useRef, useState } from "react";

type Seg = { t: string; c?: string };

const A = "text-[#c3d4c8]"; // annotations
const K = "text-[#e6c9a8]"; // keywords
const T = "text-[#9fc2d8]"; // types
const S = "text-[#b8d6a8]"; // strings
const M = "text-[#f0e6d8]"; // methods
const C = "text-white/55"; // comments

// An illustrative Spring Boot REST endpoint (a sample, not code from a listed project).
const lines: Seg[][] = [
  [{ t: "// Example: a simple REST endpoint", c: C }],
  [{ t: "@RestController", c: A }],
  [{ t: "@RequestMapping", c: A }, { t: "(" }, { t: '"/api/books"', c: S }, { t: ")" }],
  [{ t: "public class ", c: K }, { t: "BookController", c: T }, { t: " {" }],
  [],
  [{ t: "  private final ", c: K }, { t: "BookService", c: T }, { t: " service;" }],
  [],
  [{ t: "  @GetMapping", c: A }, { t: "(" }, { t: '"/{id}"', c: S }, { t: ")" }],
  [{ t: "  public ", c: K }, { t: "Book", c: T }, { t: " " }, { t: "find", c: M }, { t: "(" }, { t: "@PathVariable ", c: A }, { t: "Long", c: T }, { t: " id) {" }],
  [{ t: "    return ", c: K }, { t: "service." }, { t: "findById", c: M }, { t: "(id);" }],
  [{ t: "  }" }],
  [{ t: "}" }],
];

const total = lines.reduce((n, l) => n + l.reduce((m, s) => m + s.t.length, 0) + 1, 0);

/** Types the sample once when it scrolls into view, then rests on the finished listing. */
export function CodeWindow() {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(total);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = ref.current;
    if (!el) return;
    let timer: ReturnType<typeof setInterval> | undefined;
    let started = false;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || started) return;
        started = true;
        observer.disconnect();
        let n = 0;
        setShown(0);
        timer = setInterval(() => {
          n += 4;
          if (n >= total) {
            n = total;
            clearInterval(timer);
          }
          setShown(n);
        }, 28);
      },
      { threshold: 0.4 }
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
      if (timer) clearInterval(timer);
    };
  }, []);

  let budget = shown;
  const typing = shown < total;
  let cursorPlaced = false;

  return (
    <figure ref={ref} className="rounded-[1.1rem] bg-umber p-2.5 shadow-[0_40px_80px_-36px_rgba(47,40,35,0.6)]">
      <figcaption className="sr-only">An example Spring Boot REST controller written in Java.</figcaption>
      <div aria-hidden className="flex items-center justify-between px-2 pb-2.5 pt-1">
        <div className="flex gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-[#e8a598]/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#e9cf8f]/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#a9c9a4]/80" />
        </div>
        <span className="text-xs text-white/65">BookController.java</span>
        <span className="w-10" />
      </div>
      <pre
        aria-hidden
        className="min-h-[300px] overflow-x-auto rounded-[0.7rem] bg-umber-deep p-4 font-mono text-[11px] leading-[1.75] text-white/85 sm:p-5 sm:text-[12.5px] lg:text-[13px]"
      >
        {lines.map((line, li) => {
          const visibleLine = budget > 0;
          const out = line.map((seg, si) => {
            if (budget <= 0) return null;
            const part = seg.t.slice(0, budget);
            budget -= seg.t.length;
            return (
              <span key={si} className={seg.c}>
                {part}
              </span>
            );
          });
          if (budget > 0) budget -= 1;
          const showCursor = !cursorPlaced && (budget <= 0 || li === lines.length - 1) && visibleLine;
          if (showCursor) cursorPlaced = true;
          return (
            <div key={li} className="flex">
              <span className="mr-4 w-4 shrink-0 select-none text-right text-white/60">{li + 1}</span>
              <span className="whitespace-pre">
                {visibleLine ? out : null}
                {showCursor && typing && (
                  <span className="ml-px inline-block h-[1.1em] w-[2px] translate-y-[3px] bg-sage-light" />
                )}
              </span>
            </div>
          );
        })}
      </pre>
    </figure>
  );
}
