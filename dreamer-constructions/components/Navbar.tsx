"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";

export default function Navbar() {
  const [isVisible, setIsVisible] = useState(true);
  const [isScrolled, setIsScrolled] = useState(false);
  const lastScrollY = useRef(0);

  useEffect(() => {
    lastScrollY.current = window.scrollY;

    const handleScroll = () => {
      const currentY = window.scrollY;
      const delta = currentY - lastScrollY.current;

      setIsScrolled(currentY > 40);

      if (currentY <= 40) {
        setIsVisible(true);
        lastScrollY.current = currentY;
        return;
      }

      if (delta > 6) {
        setIsVisible(false);
        lastScrollY.current = currentY;
      } else if (delta < -6) {
        setIsVisible(true);
        lastScrollY.current = currentY;
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-4 py-3.5 sm:px-6 sm:py-4 md:px-12 md:py-5 transition-all duration-300 ease-out ${isVisible
        ? "translate-y-0 opacity-100"
        : "-translate-y-full opacity-0 pointer-events-none"
        } ${isScrolled && isVisible
          ? "bg-white/80 backdrop-blur-md shadow-xs"
          : "bg-transparent"
        }`}
    >
      {/* Brand Logo */}
      <div className="flex items-center gap-2">
        <Link
          href="/"
          className="text-xl md:text-2xl font-black tracking-tight text-neutral-900 select-none uppercase font-sans hover:opacity-80 transition-opacity"
        >
          DREAMER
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
