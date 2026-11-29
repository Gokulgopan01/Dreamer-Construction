"use client";

import Link from "next/link";

export default function Navbar() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 md:px-12 py-5 transition-all duration-300">
      {/* Brand Logo */}
      <div className="flex items-center gap-2">
        <Link
          href="/"
          className="text-xl md:text-2xl font-black tracking-tight text-neutral-900 select-none uppercase font-sans hover:opacity-80 transition-opacity"
        >
          FIND
        </Link>
      </div>

      {/* Center Nav Links */}
      <nav className="hidden md:flex items-center gap-8 text-[13px] font-medium tracking-wide text-neutral-800">
        <a href="#search" className="hover:text-black transition-colors">
          Search
        </a>
        <a href="#agents" className="hover:text-black transition-colors">
          Agents
        </a>
        <a href="#join" className="hover:text-black transition-colors">
          Join
        </a>
        <a href="#properties" className="hover:text-black transition-colors">
          Properties
        </a>
        <a href="#resources" className="hover:text-black transition-colors">
          Resources
        </a>
        <a href="#about" className="hover:text-black transition-colors">
          About
        </a>
      </nav>

      {/* CTA Button */}
      <div className="flex items-center gap-4">
        <button className="px-5 py-2 rounded-full bg-neutral-900 text-white text-xs md:text-sm font-medium tracking-wide hover:bg-neutral-800 transition-all shadow-sm active:scale-95">
          Sign In
        </button>
      </div>
    </header>
  );
}
