"use client";

import { useEffect, useRef } from "react";

export default function Hero() {
  const cursorRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const interval = setInterval(() => {
      if (cursorRef.current) {
        cursorRef.current.style.opacity =
          cursorRef.current.style.opacity === "0" ? "1" : "0";
      }
    }, 500);
    return () => clearInterval(interval);
  }, []);

  return (
    <section
      id="hero"
      className="hero-bg min-h-screen flex items-center justify-center px-6 pt-20"
    >
      <div className="max-w-4xl mx-auto text-center">
        {/* Badge disponibilité */}
        <div className="inline-flex items-center gap-2 bg-dark-card border border-dark-border rounded-full px-4 py-2 mb-8 text-sm text-slate-400">
          <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
          Disponible pour projets freelance
        </div>

        {/* Titre principal */}
        <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
          Bonjour, je suis{" "}
          <span className="gradient-text">Dimby R.</span>
          <span ref={cursorRef} className="text-primary ml-1">|</span>
        </h1>

        <p className="text-xl md:text-2xl text-slate-400 mb-4 font-light">
          Développeur Full-Stack
        </p>

        <p className="text-slate-500 max-w-2xl mx-auto mb-10 leading-relaxed">
          Je construis des applications web modernes et performantes pour des
          clients internationaux. Basé à Madagascar, disponible partout dans le
          monde.
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="#projects"
            className="bg-primary hover:bg-primary-dark text-white px-8 py-4 rounded-xl font-semibold transition-all duration-200 glow hover:scale-105"
          >
            Voir mes projets
          </a>
          <a
            href="#contact"
            className="border border-dark-border hover:border-primary text-slate-300 hover:text-white px-8 py-4 rounded-xl font-semibold transition-all duration-200"
          >
            Me contacter
          </a>
        </div>

        {/* Stats */}
        <div className="mt-20 grid grid-cols-3 gap-8 max-w-md mx-auto">
          {[
            { value: "5+", label: "Projets livrés" },
            { value: "3+", label: "Ans d'expérience" },
            { value: "100%", label: "Satisfaction client" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-3xl font-bold gradient-text">{stat.value}</div>
              <div className="text-xs text-slate-500 mt-1">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Scroll indicator */}
        <div className="mt-16 animate-float">
          <svg
            className="w-6 h-6 mx-auto text-slate-600"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 9l-7 7-7-7"
            />
          </svg>
        </div>
      </div>
    </section>
  );
}
