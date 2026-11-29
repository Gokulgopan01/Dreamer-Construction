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

  // The moving unit (Building + attached bottom clouds)
  const movingUnitRef = useRef<HTMLDivElement>(null);

  // Ambient cloud volume that rises to center
  const centerCloudsRef = useRef<HTMLDivElement>(null);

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
              end: "+=3600",
              pin: true,
              scrub: 1,
              anticipatePin: 1,
            },
          });

          /* ==========================================================
             THE EXACT SEAMLESS CHOREOGRAPHY:
             1. Initial:
                - Hero headline and CTA centered in top/middle.
                - Building top half peeks at bottom.
                - Attached directly at the cut edge of the building is a soft cloud layer.
             2. On scroll:
                - Hero text fades out (0 -> 0.8).
                - The building scrolls upward with its attached base clouds covering the cut bottom!
                - As the building scrolls past and its bottom clouds rise to the middle of the screen (1.5 -> 2.5),
                  rich center clouds billow in to fill the middle viewport.
                - EXACTLY when the clouds reach the middle (2.2 -> 3.2), the monumental FIND Real Estate reveals!
             ========================================================== */

          masterTl
            // Step 1: Hero text fades out
            .to(
              heroContentRef.current,
              {
                y: -70,
                opacity: 0,
                duration: 0.8,
                ease: "power2.inOut",
              },
              0
            )

            // Step 2: The unit (building + base clouds) scrolls continuously upwards
            .to(
              movingUnitRef.current,
              {
                yPercent: -85, // Scrolls building all the way past, placing its clouds right in the center!
                duration: 2.8,
                ease: "power1.inOut",
              },
              0
            )

            // Step 3: Expanding center clouds billow in as the clouds reach the middle
            .fromTo(
              centerCloudsRef.current,
              { opacity: 0, scale: 0.85, y: 80 },
              {
                opacity: 1,
                scale: 1.05,
                y: 0,
                duration: 1.8,
                ease: "power2.out",
              },
              1.6
            )

            // Step 4: When clouds reach the middle, FIND Real Estate reveals on top of the clouds!
            .fromTo(
              logoSectionRef.current,
              {
                opacity: 0,
                scale: 0.82,
                y: 50,
              },
              {
                opacity: 1,
                scale: 1,
                y: 0,
                duration: 1.8,
                ease: "power2.out",
              },
              2.0
            )

            // Parallax shift of image inside FIND text
            .fromTo(
              findLogoTextRef.current,
              {
                backgroundPosition: "50% 15%",
              },
              {
                backgroundPosition: "50% 45%",
                duration: 2.0,
                ease: "power1.out",
              },
              2.0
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
              2.4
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
          2. THE MOVING UNIT: BUILDING + ATTACHED BOTTOM CLOUDS
          - The building starts with its top half visible at the bottom.
          - Right at the bottom edge where the building ends,
            clouds are attached so there is NO harsh cut!
          - When scrolled, this entire unit moves up together,
            and the clouds rise right into the middle of the screen.
          ======================================================== */}
      <div
        ref={movingUnitRef}
        className="gpu-layer absolute top-[52vh] sm:top-[50vh] md:top-[48vh] left-0 right-0 w-full flex flex-col items-center pointer-events-none z-10"
      >
        {/* Building */}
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

        {/* Clouds attached right at and under the bottom of the building */}
        <div className="relative -mt-16 sm:-mt-24 md:-mt-32 w-full flex items-center justify-center pointer-events-none">
          <div className="relative w-[110vw] max-w-[1400px] h-[45vh] sm:h-[55vh]">
            <Image
              src="/images/cloud-bottom.webp"
              alt="Clouds under building"
              fill
              sizes="100vw"
              className="object-contain mix-blend-screen opacity-95"
            />
          </div>
        </div>
      </div>

      {/* ========================================================
          3. CENTER ATMOSPHERIC CLOUDS
          Expands across the middle as the building clouds arrive
          ======================================================== */}
      <div
        ref={centerCloudsRef}
        className="gpu-layer absolute inset-0 flex items-center justify-center pointer-events-none z-20 opacity-0"
      >
        <div className="relative w-[120vw] max-w-[1500px] h-[80vh]">
          <Image
            src="/images/cloud-center.webp"
            alt="Center Clouds"
            fill
            sizes="100vw"
            className="object-contain mix-blend-screen opacity-90"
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
          - Appears right when the clouds reach the middle of the screen!
          - Positioned in the center of the clouds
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
