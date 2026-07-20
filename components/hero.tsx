"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function Hero() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const appRef = useRef<any>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    // Create and inject the script
    const script = document.createElement("script");
    script.type = "module";
    script.text = `
      import TubesCursor from "https://cdn.jsdelivr.net/npm/threejs-components@0.0.19/build/cursors/tubes1.min.js";

      const canvas = document.getElementById("tubes-canvas");
      if (canvas && !canvas.dataset.initialized) {
        canvas.dataset.initialized = "true";

        const app = TubesCursor(canvas, {
          tubes: {
            colors: ["#3b82f6", "#a855f7", "#10b981", "#ef4444", "#f59e0b"],
            lights: {
              intensity: 200,
              colors: ["#3b82f6", "#a855f7", "#10b981", "#ef4444", "#f59e0b"]
            }
          }
        });

        // Store app globally for cleanup
        window.__tubesApp = app;

        // Click to randomize colors
        const randomColors = (count) => {
          return new Array(count)
            .fill(0)
            .map(() => "#" + Math.floor(Math.random() * 16777215).toString(16).padStart(6, "0"));
        };

        document.addEventListener("click", () => {
          const colors = randomColors(3);
          const lightsColors = randomColors(4);
          app.tubes.setColors(colors);
          app.tubes.setLightsColors(lightsColors);
        });
      }
    `;

    document.head.appendChild(script);

    // Cleanup
    return () => {
      if (script.parentNode) {
        script.parentNode.removeChild(script);
      }
    };
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
      {/* Tubes Canvas */}
      <canvas
        ref={canvasRef}
        id="tubes-canvas"
        className="absolute inset-0 z-0 w-full h-full"
      />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="space-y-8 animate-fade-in">
          {/* Name */}
          <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight">
            <span className="text-gradient">Raisa Tabassum Kabir</span>
          </h1>

          {/* Tagline */}
          <p className="text-xl sm:text-2xl md:text-3xl text-muted-foreground max-w-3xl mx-auto">
            Software Engineer and Java Expert
          </p>

          {/* Stats */}
          <div className="flex flex-wrap justify-center gap-6 text-sm sm:text-base">
            <div className="glass px-4 py-2 rounded-full">
              <span className="text-gradient font-semibold">Software Engineer</span>{" "}
              <span className="text-muted-foreground">Specialist</span>
            </div>
            <div className="glass px-4 py-2 rounded-full">
              <span className="text-gradient font-semibold">Full Stack</span>{" "}
              <span className="text-muted-foreground">Solutions</span>
            </div>
            <div className="glass px-4 py-2 rounded-full">
              <span className="text-gradient font-semibold">Interactive</span>{" "}
              <span className="text-muted-foreground">Design</span>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row justify-center gap-4 pt-4">
            <Link
              href="/#projects"
              className="inline-flex items-center justify-center px-8 py-3 rounded-lg bg-primary/10 border border-primary text-primary font-medium hover:bg-primary hover:text-white transition-all glow-hover group"
            >
              View Projects
              <ArrowRight size={18} className="ml-2 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              href="/meet"
              className="inline-flex items-center justify-center px-8 py-3 rounded-lg bg-primary/10 border border-primary text-primary font-medium hover:bg-primary hover:text-white transition-all glow-hover"
            >
              Schedule a Meeting
            </Link>
          </div>

          {/* Scroll Indicator */}
          <div className="pt-8 animate-bounce">
            <div className="w-6 h-10 border-2 border-primary/50 rounded-full mx-auto flex justify-center">
              <div className="w-1 h-3 bg-primary rounded-full mt-2 animate-pulse" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
