"use client";

import { useRef } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

export default function CinematicExperience() {
  const containerRef = useRef<HTMLDivElement>(null);

  // Hero text refs
  const heroContentRef = useRef<HTMLDivElement>(null);
  const heroTitleRef = useRef<HTMLHeadingElement>(null);
  const heroSubRef = useRef<HTMLParagraphElement>(null);
  const heroCtaRef = useRef<HTMLDivElement>(null);

  // The moving unit (Building + attached bottom full-bleed clouds)
  const movingUnitRef = useRef<HTMLDivElement>(null);

  // Full-screen atmospheric cloud blanket
  const fullCloudsRef = useRef<HTMLDivElement>(null);

  // FIND Logo refs
  const logoSectionRef = useRef<HTMLDivElement>(null);
  const findLogoTextRef = useRef<HTMLHeadingElement>(null);
  const logoSubtitleRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      // 1. Initial page load entrance: clean title & CTA
      const entranceTl = gsap.timeline({ defaults: { ease: "power3.out" } });
      entranceTl
        .fromTo(
          heroTitleRef.current,
          { y: 30, opacity: 0 },
          { y: 0, opacity: 1, duration: 1.0, delay: 0.1 }
        )
        .fromTo(
          heroSubRef.current,
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.8 },
          "-=0.6"
        )
        .fromTo(
          heroCtaRef.current,
          { scale: 0.9, opacity: 0 },
          { scale: 1, opacity: 1, duration: 0.7 },
          "-=0.5"
        );

      // 2. Master ScrollTrigger Timeline
      const mm = gsap.matchMedia();

      mm.add(
        {
          isDesktop: "(min-width: 768px)",
          isMobile: "(max-width: 767px)",
        },
        () => {
          const masterTl = gsap.timeline({
            scrollTrigger: {
              trigger: containerRef.current,
              start: "top top",
              end: "+=4000",
              pin: true,
              scrub: 1,
              anticipatePin: 1,
            },
          });

          /* ==========================================================
             THE EXACT SEAMLESS CHOREOGRAPHY:
             
             PHASE 1: (Scroll 0 -> 1.0)
             - Hero text fades out smoothly as scroll starts.
             - Building is peeking at bottom with full-bleed clouds resting under it.

             PHASE 2: (Scroll 0 -> 2.6)
             - Building scrolls all the way up through the viewport.
             - The full-bleed cloud bank covers the cut bottom edge completely,
               making the residence look like a penthouse floating above a sea of clouds.
             - Building moves entirely out of the top of the viewport (yPercent: -135%).

             PHASE 3: (Scroll 2.2 -> 3.4)
             - As the building exits the top, the clouds rise up to fill the screen
               as a full-screen cloud blanket across the entire viewport.

             PHASE 4: (Scroll 3.0 -> 4.2)
             - ONLY AFTER the building has completely cleared off the screen,
               the monumental FIND Real Estate logo reveals cleanly in the center of the clouds!
             ========================================================== */

          masterTl
            // 1. Fade out hero text
            .to(
              heroContentRef.current,
              {
                y: -80,
                opacity: 0,
                duration: 0.8,
                ease: "power2.inOut",
              },
              0
            )

            // 2. The entire unit (building + under-clouds) scrolls up until building is COMPLETELY OFF-SCREEN
            .to(
              movingUnitRef.current,
              {
                yPercent: -130, // Entire building is fully off the top of the screen
                duration: 2.8,
                ease: "power1.inOut",
              },
              0
            )

            // 3. Full-screen atmospheric clouds expand across the viewport as the building exits
            .fromTo(
              fullCloudsRef.current,
              { opacity: 0, scale: 0.95 },
              {
                opacity: 1,
                scale: 1,
                duration: 1.8,
                ease: "power2.out",
              },
              2.0
            )

            // 4. ONLY AFTER the building is scrolled completely out of screen: reveal FIND Real Estate!
            .fromTo(
              logoSectionRef.current,
              {
                opacity: 0,
                scale: 0.84,
                y: 60,
              },
              {
                opacity: 1,
                scale: 1,
                y: 0,
                duration: 1.6,
                ease: "power2.out",
              },
              2.8 // Strictly after the building has exited!
            )

            // Building photo parallax shift inside FIND letters
            .fromTo(
              findLogoTextRef.current,
              {
                backgroundPosition: "50% 15%",
              },
              {
                backgroundPosition: "50% 45%",
                duration: 1.8,
                ease: "power1.out",
              },
              2.8
            )

            // "Real Estate" text reveal
            .fromTo(
              logoSubtitleRef.current,
              {
                opacity: 0,
                y: 20,
              },
              {
                opacity: 1,
                y: 0,
                duration: 1.4,
                ease: "power2.out",
              },
              3.2
            );
        }
      );
    },
    { scope: containerRef }
  );

  return (
    <div
      ref={containerRef}
      className="relative w-full h-screen overflow-hidden select-none bg-sky-300"
    >
      {/* ========================================================
          1. SKY BACKGROUND (Clear, beautiful blue sky)
          ======================================================== */}
      <div className="absolute inset-0 w-full h-full pointer-events-none z-0">
        <Image
          src="/images/sky-bg.webp"
          alt="Atmospheric Blue Sky"
          fill
          priority
          sizes="100vw"
          className="object-cover object-top"
          quality={95}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-sky-400/15 via-transparent to-transparent pointer-events-none" />
      </div>

      {/* ========================================================
          2. THE MOVING UNIT: BUILDING + FULL-BLEED UNDER-CLOUDS
          - Building starts with its top section visible at bottom.
          - Underneath the building is a FULL-BLEED (100vw+), wide, deep
            cloud bank that completely covers the bottom cut edge
            and stretches all the way across the screen!
          - As the user scrolls, the building floats on top of this cloud sea
            and travels up until it leaves the screen entirely.
          ======================================================== */}
      <div
        ref={movingUnitRef}
        className="gpu-layer absolute top-[52vh] sm:top-[50vh] md:top-[48vh] left-0 right-0 w-full flex flex-col items-center pointer-events-none z-10"
      >
        {/* The Building */}
        <div className="relative w-[92vw] sm:w-[82vw] md:w-[74vw] lg:w-[68vw] max-w-[1260px] aspect-[1774/887] drop-shadow-[0_20px_40px_rgba(15,23,42,0.18)]">
          <Image
            src="/images/Dreamer_building.png"
            alt="FIND Luxury Building"
            fill
            priority
            sizes="(max-width: 768px) 95vw, 75vw"
            className="object-contain object-top"
          />
        </div>

        {/* FULL-BLEED CLOUD SEA UNDERNEATH THE BUILDING
            Stretches 100vw edge-to-edge, overlapping the bottom of the building */}
        <div className="relative -mt-24 sm:-mt-36 md:-mt-44 w-screen left-1/2 -translate-x-1/2 flex items-center justify-center pointer-events-none">
          <div className="relative w-[130vw] min-w-full h-[65vh] sm:h-[75vh]">
            <Image
              src="/images/cloud-bottom.webp"
              alt="Cloud Sea Under Building"
              fill
              sizes="100vw"
              className="object-cover object-top mix-blend-screen opacity-95 scale-y-110"
            />
          </div>
        </div>
      </div>

      {/* ========================================================
          3. FULL-SCREEN CLOUD BLANKET
          Expands across the entire screen after the building exits,
          creating the pure cloud atmosphere for FIND.
          ======================================================== */}
      <div
        ref={fullCloudsRef}
        className="gpu-layer absolute inset-0 w-full h-full pointer-events-none z-20 opacity-0"
      >
        {/* Layer 1: Ambient wide center cloud */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="relative w-[135vw] max-w-[1800px] h-full">
            <Image
              src="/images/cloud-center.webp"
              alt="Atmospheric Clouds"
              fill
              sizes="100vw"
              className="object-cover mix-blend-screen opacity-90"
            />
          </div>
        </div>
        {/* Layer 2: Flanking soft side mist */}
        <div className="absolute -left-[10%] bottom-0 w-[60vw] h-[70vh]">
          <Image
            src="/images/cloud-left.webp"
            alt="Left Cloud"
            fill
            sizes="60vw"
            className="object-contain object-left-bottom mix-blend-screen opacity-85"
          />
        </div>
        <div className="absolute -right-[10%] bottom-0 w-[60vw] h-[70vh]">
          <Image
            src="/images/cloud-right.webp"
            alt="Right Cloud"
            fill
            sizes="60vw"
            className="object-contain object-right-bottom mix-blend-screen opacity-85"
          />
        </div>
      </div>

      {/* ========================================================
          4. HERO SECTION (Initial Text)
          - Centered: "Find What Moves You"
          - Subtitle: "Expert agents. Real estate. A clear path to find what moves you."
          - Clean dark rounded CTA button: "Real Estate →"
          ======================================================== */}
      <div
        ref={heroContentRef}
        className="absolute inset-0 flex flex-col items-center justify-start pt-[12vh] sm:pt-[14vh] md:pt-[16vh] text-center px-6 pointer-events-auto z-30"
      >
        <h1
          ref={heroTitleRef}
          className="text-4xl sm:text-6xl md:text-7xl lg:text-[76px] font-bold text-neutral-900 tracking-tight leading-[1.08] max-w-5xl"
        >
          Find What Moves You
        </h1>
        <p
          ref={heroSubRef}
          className="mt-3 sm:mt-4 text-base sm:text-lg md:text-xl text-neutral-700/90 font-normal tracking-wide max-w-xl"
        >
          Expert agents. Real estate. A clear path to find what moves you.
        </p>
        <div ref={heroCtaRef} className="mt-6 sm:mt-7 flex items-center justify-center">
          <a
            href="#explore"
            className="group inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-neutral-900 text-white text-xs sm:text-sm font-medium tracking-wide shadow-md hover:bg-neutral-800 transition-all hover:scale-105 active:scale-95"
          >
            <span>Real Estate</span>
            <svg
              className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M14 5l7 7m0 0l-7 7m7-7H3"
              />
            </svg>
          </a>
        </div>
      </div>

      {/* ========================================================
          5. THE FIND LOGO REVEAL
          - strictly appears ONLY AFTER the building has fully scrolled out of view!
          - Positioned in the center of the full-screen cloud atmosphere
          - Building image clipped inside FIND text
          - "Real Estate" directly underneath
          ======================================================== */}
      <div
        ref={logoSectionRef}
        className="gpu-layer absolute inset-0 flex flex-col items-center justify-center text-center px-6 pointer-events-none z-40 opacity-0"
      >
        <div className="relative z-10 flex flex-col items-center justify-center">
          <h2
            ref={findLogoTextRef}
            className="text-clip-building font-black text-[24vw] sm:text-[22vw] md:text-[20vw] lg:text-[240px] xl:text-[290px] leading-[0.85] select-none uppercase filter drop-shadow-[0_12px_24px_rgba(0,0,0,0.14)]"
            style={{
              WebkitBackgroundClip: "text",
              backgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            FIND
          </h2>

          <div
            ref={logoSubtitleRef}
            className="mt-4 sm:mt-6 flex flex-col items-center gap-2"
          >
            <p className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-semibold uppercase text-neutral-900/90 tracking-[0.2em] font-sans">
              Real Estate
            </p>
          </div>
        </div>
      </div>

      {/* Scroll indicator hint at bottom */}
      <div className="absolute bottom-5 left-1/2 -translate-x-1/2 z-30 flex flex-col items-center gap-1.5 pointer-events-none opacity-50">
        <span className="text-[10px] uppercase tracking-widest text-neutral-700 font-semibold">
          Scroll
        </span>
        <div className="w-3.5 h-6 border-2 border-neutral-700/60 rounded-full flex justify-center pt-1">
          <div className="w-1 h-1.5 bg-neutral-700 rounded-full animate-bounce" />
        </div>
      </div>
    </div>
  );
}
