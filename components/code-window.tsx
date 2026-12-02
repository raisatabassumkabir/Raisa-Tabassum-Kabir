"use client";

import { useEffect, useState } from "react";

type Seg = { t: string; c?: string };

const A = "text-[#c3d4c8]"; // annotations
const K = "text-[#e6c9a8]"; // keywords
const T = "text-[#9fc2d8]"; // types
const S = "text-[#b8d6a8]"; // strings
const M = "text-[#f0e6d8]"; // methods
const C = "text-white/35"; // comments

// A small Spring Boot controller, tokenised for soft syntax colouring.
const lines: Seg[][] = [
  [{ t: "// Library Management System", c: C }],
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

export function CodeWindow() {
  const [shown, setShown] = useState(total);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let n = 0;
    let pause = 0;
    setShown(0);
    const id = setInterval(() => {
      if (n >= total) {
        pause += 1;
        if (pause > 90) {
          n = 0;
          pause = 0;
        }
      } else {
        n += 1;
      }
      setShown(n);
    }, 38);
    return () => clearInterval(id);
  }, []);

  let budget = shown;
  let cursorPlaced = false;

  return (
    <div className="rounded-[1.1rem] bg-[#3b342f] p-2.5 shadow-[0_40px_80px_-36px_rgba(47,40,35,0.6)]">
      <div className="flex items-center justify-between px-2 pb-2.5 pt-1">
        <div className="flex gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-[#e8a598]/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#e9cf8f]/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#a9c9a4]/80" />
        </div>
        <span className="text-[11px] text-white/40">BookController.java</span>
        <span className="w-10" />
      </div>
      <pre style={{ fontFamily: "ui-monospace, SFMono-Regular, Menlo, Consolas, monospace" }} className="min-h-[300px] overflow-x-auto rounded-[0.7rem] bg-[#2c2723] p-4 text-[11px] sm:p-5 sm:text-[12.5px] leading-[1.75] text-white/80 lg:text-[13px]">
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
              <span className="mr-4 w-4 shrink-0 select-none text-right text-white/20">{li + 1}</span>
              <span className="whitespace-pre">
                {visibleLine ? out : null}
                {showCursor && <span className="ml-px inline-block h-[1.1em] w-[2px] translate-y-[3px] animate-pulse bg-[#c3d4c8]" />}
              </span>
            </div>
          );
        })}
      </pre>
    </div>
  );
}
