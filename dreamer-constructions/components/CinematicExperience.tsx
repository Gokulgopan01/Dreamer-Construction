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

  // Building with zero-gap clouds seamlessly attached directly at its base
  const buildingUnitRef = useRef<HTMLDivElement>(null);

  // Full atmospheric cloud blanket
  const atmosphericCloudsRef = useRef<HTMLDivElement>(null);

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
              end: "+=4400",
              pin: true,
              scrub: 1,
              anticipatePin: 1,
            },
          });

          /* ==========================================================
             THE EXACT SEAMLESS CHOREOGRAPHY:
             
             1. Initial Screen:
                - Hero text centered.
                - Building top peeks at the bottom of the viewport.
             
             2. On Scroll:
                - Hero text fades out smoothly.
                - The building ascends continuously.
                - The clouds are DIRECTLY attached to the bottom of the house (zero gap!),
                  flowing naturally around the lower architecture and stretching edge-to-edge.
                - The building continues all the way up and leaves the screen completely.
             
             3. Transition to Cloudscape:
                - Full-screen soft clouds fill the middle of the viewport as the building exits.
             
             4. The FIND Real Estate Reveal:
                - Strictly AFTER the building has fully scrolled out of the screen,
                  the FIND logo reveals centered in the clouds!
             ========================================================== */

          masterTl
            // Step 1: Fade out hero text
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

            // Step 2: The building (with zero-gap clouds attached) scrolls up and COMPLETELY leaves the top of the viewport
            .to(
              buildingUnitRef.current,
              {
                yPercent: -140, // Completely off screen past the top
                duration: 2.8,
                ease: "power1.inOut",
              },
              0
            )

            // Step 3: Full-screen cloud blanket fills the viewport as the building exits
            .fromTo(
              atmosphericCloudsRef.current,
              { opacity: 0, scale: 0.92 },
              {
                opacity: 1,
                scale: 1,
                duration: 1.8,
                ease: "power2.out",
              },
              1.8
            )

            // Step 4: Strictly AFTER the building has completely left the screen: Reveal FIND!
            .fromTo(
              logoSectionRef.current,
              {
                opacity: 0,
                scale: 0.82,
                y: 60,
              },
              {
                opacity: 1,
                scale: 1,
                y: 0,
                duration: 1.6,
                ease: "power2.out",
              },
              2.8
            )

            // Parallax shift of building photo inside FIND letters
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
          2. BUILDING WITH ZERO-GAP STRETCHED CLOUDS DIRECTLY BELOW
          - ZERO space between the house and the clouds!
          - The clouds stretch wide across the entire composition.
          - Initial position: Top penthouse peeks at the bottom of screen.
          - On scroll: Moves continuously upwards until completely gone!
          ======================================================== */}
      <div
        ref={buildingUnitRef}
        className="gpu-layer absolute top-[50vh] sm:top-[48vh] md:top-[46vh] left-0 right-0 w-full flex items-start justify-center pointer-events-none z-10"
      >
        <div className="relative w-[100vw] sm:w-[94vw] md:w-[88vw] lg:w-[82vw] max-w-[1550px] aspect-[2600/1600] drop-shadow-[0_25px_45px_rgba(15,23,42,0.18)]">
          <Image
            src="/images/building-with-clouds.webp"
            alt="FIND Luxury Building in the Clouds"
            fill
            priority
            sizes="100vw"
            className="object-contain object-top"
          />
        </div>
      </div>

      {/* ========================================================
          3. FULL-SCREEN ATMOSPHERIC CLOUD BLANKET
          Fills the screen seamlessly as the building leaves
          ======================================================== */}
      <div
        ref={atmosphericCloudsRef}
        className="gpu-layer absolute inset-0 w-full h-full pointer-events-none z-20 opacity-0"
      >
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="relative w-[130vw] max-w-[1700px] h-full">
            <Image
              src="/images/cloud-center.webp"
              alt="Atmospheric Clouds"
              fill
              sizes="100vw"
              className="object-cover mix-blend-screen opacity-90"
            />
          </div>
        </div>
        <div className="absolute -left-[10%] bottom-0 w-[55vw] h-[65vh]">
          <Image
            src="/images/cloud-left.webp"
            alt="Left Cloud"
            fill
            sizes="55vw"
            className="object-contain object-left-bottom mix-blend-screen opacity-80"
          />
        </div>
        <div className="absolute -right-[10%] bottom-0 w-[55vw] h-[65vh]">
          <Image
            src="/images/cloud-right.webp"
            alt="Right Cloud"
            fill
            sizes="55vw"
            className="object-contain object-right-bottom mix-blend-screen opacity-80"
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
          - Centered in the middle of the clouds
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
