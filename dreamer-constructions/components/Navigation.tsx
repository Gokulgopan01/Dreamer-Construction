"use client";

import React from "react";

export default function Navigation() {
  return (
    <header className="fixed top-0 left-0 w-full z-50 flex items-center justify-between px-6 md:px-14 py-6 mix-blend-difference pointer-events-none">
      <div className="flex items-center space-x-3 pointer-events-auto">
        <span className="text-xl md:text-2xl tracking-[0.25em] uppercase font-serif-luxury font-light text-[#f5ebd9]">
          ÉTERNELLE
        </span>
      </div>

      <nav className="hidden md:flex items-center space-x-10 text-xs tracking-[0.25em] uppercase text-[#ded7c8] font-light pointer-events-auto">
        <a href="#hero" className="hover:text-[#c9a86a] transition-colors duration-300">
          The Scent
        </a>
        <a href="#story" className="hover:text-[#c9a86a] transition-colors duration-300">
          Philosophy
        </a>
        <a href="#notes" className="hover:text-[#c9a86a] transition-colors duration-300">
          Olfactory
        </a>
        <a href="#showcase" className="hover:text-[#c9a86a] transition-colors duration-300">
          Vessel
        </a>
      </nav>

      <div className="pointer-events-auto">
        <button
          onClick={() => {
            const el = document.getElementById("showcase");
            el?.scrollIntoView({ behavior: "smooth" });
          }}
          className="border border-[#c9a86a]/40 bg-[#c9a86a]/10 hover:bg-[#c9a86a] hover:text-[#0a0a08] transition-all duration-500 text-[#f4ece1] px-5 py-2.5 rounded-full text-[11px] tracking-[0.2em] uppercase backdrop-blur-md"
        >
          Acquire Edition
        </button>
      </div>
    </header>
  );
}
