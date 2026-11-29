"use client";

import { useRef } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

interface ServiceItem {
  id: "buy" | "sell" | "rent";
  title: string;
  description: string;
  image: string;
  label: string;
}

const SERVICES: ServiceItem[] = [
  {
    id: "buy",
    title: "BUY",
    description:
      "A curated collection of distinctive architectural estates and penthouses designed for visionary lifestyles.",
    image: "/images/buy/hero.webp",
    label: "Explore Properties",
  },
  {
    id: "sell",
    title: "SELL",
    description:
      "Ready for your next move? Let our experts help you present your property and achieve the right opportunity.",
    image: "/images/sell/hero.webp",
    label: "List With Us",
  },
  {
    id: "rent",
    title: "RENT",
    description:
      "Discover spaces that fit your lifestyle. Find a property that feels like home.",
    image: "/images/rent/hero.webp",
    label: "Browse Leases",
  },
];

export default function ServicesShowcase() {
  const containerRef = useRef<HTMLDivElement>(null);

  // Row container refs
  const rowRefs = useRef<(HTMLDivElement | null)[]>([]);
  const imageRefs = useRef<(HTMLDivElement | null)[]>([]);
  const titleRefs = useRef<(HTMLHeadingElement | null)[]>([]);
  const descRefs = useRef<(HTMLParagraphElement | null)[]>([]);
  const arrowRefs = useRef<(HTMLDivElement | null)[]>([]);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(
        {
          isDesktop: "(min-width: 768px)",
          isMobile: "(max-width: 767px)",
        },
        () => {
          // Pinned ScrollTrigger Timeline
          const masterTl = gsap.timeline({
            scrollTrigger: {
              trigger: containerRef.current,
              start: "top top",
              end: "+=3600",
              pin: true,
              scrub: 1,
              anticipatePin: 1,
            },
          });

          /* ==========================================================
             EXPANDABLE ACCORDION ARCHITECTURE (65% Active / 15% Preview)
             
             Row Heights:
             - Active Row: flex: 6.5 (or flex-grow: 6.5) -> takes ~65% of viewport
             - Inactive Preview Row: flex: 1.5 -> takes ~15% of viewport
             - Hidden / Compressed Row: flex: 0.1 -> takes minimum space

             Stage 1 (Initial):
             - BUY is active (flex: 6.5, image opacity: 1, white text)
             - SELL is preview underneath (flex: 1.5, black background, muted text)
             - RENT is below preview (flex: 0.5, black background, muted text)

             Stage 2 (Scroll):
             - BUY smoothly collapses to flex: 1.2 (inactive)
             - SELL expands to flex: 6.5 (active, image reveals, white text)
             - RENT shifts to preview at flex: 1.5

             Stage 3 (Scroll further):
             - BUY collapses to flex: 0.5
             - SELL collapses to flex: 1.2 (inactive)
             - RENT expands to flex: 6.5 (active, image reveals, white text)
             ========================================================== */

          // TRANSITION 1: BUY -> SELL
          masterTl
            // 1. BUY collapses, SELL expands
            .to(
              rowRefs.current[0],
              {
                flexGrow: 1.2,
                duration: 1.2,
                ease: "power2.inOut",
              },
              1.0
            )
            .to(
              rowRefs.current[1],
              {
                flexGrow: 6.5,
                duration: 1.2,
                ease: "power2.inOut",
              },
              1.0
            )
            .to(
              rowRefs.current[2],
              {
                flexGrow: 1.5, // RENT now becomes visible as preview
                duration: 1.2,
                ease: "power2.inOut",
              },
              1.0
            )
            // BUY visual deactivation
            .to(
              imageRefs.current[0],
              {
                opacity: 0,
                scale: 1.05,
                duration: 0.9,
                ease: "power2.inOut",
              },
              1.0
            )
            .to(
              titleRefs.current[0],
              {
                color: "#52525b", // muted zinc-600
                duration: 0.8,
              },
              1.0
            )
            .to(
              descRefs.current[0],
              {
                opacity: 0,
                y: 8,
                duration: 0.6,
              },
              1.0
            )
            .to(
              arrowRefs.current[0],
              {
                opacity: 0.3,
                duration: 0.6,
              },
              1.0
            )
            // SELL visual activation
            .to(
              imageRefs.current[1],
              {
                opacity: 1,
                scale: 1,
                duration: 1.0,
                ease: "power2.out",
              },
              1.1
            )
            .to(
              titleRefs.current[1],
              {
                color: "#ffffff",
                duration: 0.8,
              },
              1.1
            )
            .to(
              descRefs.current[1],
              {
                opacity: 1,
                y: 0,
                duration: 0.8,
              },
              1.3
            )
            .to(
              arrowRefs.current[1],
              {
                opacity: 1,
                duration: 0.8,
              },
              1.3
            );

          // TRANSITION 2: SELL -> RENT
          masterTl
            // 2. SELL collapses, RENT expands
            .to(
              rowRefs.current[0],
              {
                flexGrow: 0.5,
                duration: 1.2,
                ease: "power2.inOut",
              },
              2.6
            )
            .to(
              rowRefs.current[1],
              {
                flexGrow: 1.2,
                duration: 1.2,
                ease: "power2.inOut",
              },
              2.6
            )
            .to(
              rowRefs.current[2],
              {
                flexGrow: 6.5,
                duration: 1.2,
                ease: "power2.inOut",
              },
              2.6
            )
            // SELL visual deactivation
            .to(
              imageRefs.current[1],
              {
                opacity: 0,
                scale: 1.05,
                duration: 0.9,
                ease: "power2.inOut",
              },
              2.6
            )
            .to(
              titleRefs.current[1],
              {
                color: "#52525b",
                duration: 0.8,
              },
              2.6
            )
            .to(
              descRefs.current[1],
              {
                opacity: 0,
                y: 8,
                duration: 0.6,
              },
              2.6
            )
            .to(
              arrowRefs.current[1],
              {
                opacity: 0.3,
                duration: 0.6,
              },
              2.6
            )
            // RENT visual activation
            .to(
              imageRefs.current[2],
              {
                opacity: 1,
                scale: 1,
                duration: 1.0,
                ease: "power2.out",
              },
              2.7
            )
            .to(
              titleRefs.current[2],
              {
                color: "#ffffff",
                duration: 0.8,
              },
              2.7
            )
            .to(
              descRefs.current[2],
              {
                opacity: 1,
                y: 0,
                duration: 0.8,
              },
              2.9
            )
            .to(
              arrowRefs.current[2],
              {
                opacity: 1,
                duration: 0.8,
              },
              2.9
            );
        }
      );
    },
    { scope: containerRef }
  );

  return (
    <section
      ref={containerRef}
      className="relative w-full h-screen bg-black text-white overflow-hidden select-none z-30 flex flex-col"
    >
      {/* 1. SECTION HEADER (Clean, fixed height, NO overlap) */}
      <div className="shrink-0 w-full px-6 sm:px-12 md:px-16 pt-8 sm:pt-10 pb-4 z-40 flex flex-col sm:flex-row sm:items-end justify-between border-b border-neutral-900">
        <div>
          <span className="text-[11px] font-semibold tracking-[0.25em] text-neutral-400 uppercase">
            SERVICES
          </span>
          <h2 className="mt-1.5 text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-white leading-tight">
            How FIND Can Help You
          </h2>
        </div>
        <p className="hidden md:block max-w-xs text-xs text-neutral-400 font-light leading-relaxed">
          Comprehensive real estate representation backed by international architectural curation.
        </p>
      </div>

      {/* 2. THE EXPANDABLE ACCORDION SHOWCASE (Takes remaining full height) */}
      <div className="flex-1 w-full flex flex-col overflow-hidden min-h-0">
        {SERVICES.map((item, index) => {
          const isInitiallyActive = index === 0;
          // Initial flexGrow: 6.5 for BUY, 1.5 for SELL (preview), 0.5 for RENT (below preview)
          const initialFlexGrow = index === 0 ? 6.5 : index === 1 ? 1.5 : 0.5;

          return (
            <div
              key={item.id}
              ref={(el) => {
                rowRefs.current[index] = el;
              }}
              style={{ flexGrow: initialFlexGrow, flexBasis: "0%" }}
              className="relative w-full overflow-hidden flex items-center border-b border-neutral-900 transition-[flex-grow] duration-100 ease-out cursor-pointer"
            >
              {/* A. FULL-WIDTH BACKGROUND PROPERTY PHOTOGRAPH */}
              <div
                ref={(el) => {
                  imageRefs.current[index] = el;
                }}
                className={`absolute inset-0 w-full h-full pointer-events-none transition-opacity duration-500 ease-out ${
                  isInitiallyActive ? "opacity-100" : "opacity-0"
                }`}
              >
                <Image
                  src={item.image}
                  alt={`${item.title} Real Estate`}
                  fill
                  sizes="100vw"
                  className="object-cover object-center brightness-90"
                  priority={isInitiallyActive}
                />
                {/* Subtle dark cinematic gradient overlay to ensure perfect contrast */}
                <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/40 to-black/75" />
              </div>

              {/* B. ROW CONTENT CONTAINER */}
              <div className="relative z-10 w-full max-w-7xl mx-auto px-6 sm:px-12 md:px-16 flex items-center justify-between gap-6">
                {/* Left Column: Supporting Description */}
                <div className="w-1/3 max-w-sm hidden sm:block">
                  <p
                    ref={(el) => {
                      descRefs.current[index] = el;
                    }}
                    className={`text-xs sm:text-sm text-neutral-200/90 font-light leading-relaxed tracking-wide transition-all duration-500 ${
                      isInitiallyActive ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2"
                    }`}
                  >
                    {item.description}
                  </p>
                </div>

                {/* Center Column: Large Title (BUY / SELL / RENT) */}
                <div className="flex-1 sm:text-center">
                  <h3
                    ref={(el) => {
                      titleRefs.current[index] = el;
                    }}
                    className={`text-5xl sm:text-7xl md:text-8xl lg:text-[100px] font-black tracking-tight uppercase select-none transition-colors duration-500 ${
                      isInitiallyActive ? "text-white" : "text-neutral-600"
                    }`}
                  >
                    {item.title}
                  </h3>
                  {/* Mobile description */}
                  <p className="sm:hidden mt-1 text-[11px] text-neutral-300 font-light line-clamp-2 max-w-[220px]">
                    {item.description}
                  </p>
                </div>

                {/* Right Column: Large Interactive Arrow */}
                <div className="w-1/4 sm:w-1/3 flex justify-end items-center">
                  <div
                    ref={(el) => {
                      arrowRefs.current[index] = el;
                    }}
                    className={`flex items-center gap-3 transition-opacity duration-500 ${
                      isInitiallyActive ? "opacity-100" : "opacity-30"
                    }`}
                  >
                    <span className="hidden lg:inline text-xs font-medium uppercase tracking-widest text-neutral-300">
                      {item.label}
                    </span>
                    <div className="w-10 h-10 sm:w-14 sm:h-14 rounded-full border border-white/20 flex items-center justify-center bg-white/5 backdrop-blur-sm group-hover:bg-white group-hover:text-black transition-all">
                      <svg
                        className="w-5 h-5 sm:w-6 sm:h-6 text-white group-hover:text-black transition-colors"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={1.8}
                          d="M17 8l4 4m0 0l-4 4m4-4H3"
                        />
                      </svg>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* 3. BOTTOM BAR (Fixed minimal footer) */}
      <div className="shrink-0 w-full px-6 sm:px-12 md:px-16 py-3 z-40 flex items-center justify-between text-[11px] font-mono uppercase text-neutral-500 border-t border-neutral-900">
        <div className="flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
          <span>Interactive Services</span>
        </div>
        <span>01 — 03</span>
      </div>
    </section>
  );
}
