"use client";

import { useRef } from "react";
import Image from "next/image";
import { Playfair_Display } from "next/font/google";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

const premiumFont = Playfair_Display({ subsets: ["latin"], weight: "900" });

/* Picture inside the word. The gradient underneath fills the transparent parts
   of the photo, so every letter stays fully visible. */
const WORD_FILL =
  'url("/images/building-text-fill.JPG"), linear-gradient(to bottom, #0f172a 0%, #3b2f2a 55%, #8a6a4f 100%)';
const WORD_START = "50% 5%, 0% 0%";
const WORD_END = "50% 60%, 0% 0%";

/* The flat bottom edge of the building sits at about 58% of the image box height.
   The photo fades out just above it, which also hides the boxed cloud strip below. */
const BUILDING_FADE =
  "linear-gradient(to bottom, #000 0%, #000 44%, transparent 56%)";

/* Soft top and bottom edges, so cloud layers never show a rectangle */
const CLOUD_FADE =
  "linear-gradient(to bottom, transparent 0%, #000 30%, #000 70%, transparent 100%)";

/* Shared by the building and its cloud bank so both stay locked together */
const BUILDING_POSITION =
  "gpu-layer absolute top-[54vh] min-[501px]:top-[50vh] sm:top-[48vh] md:top-[46vh] left-0 right-0 w-full flex items-start justify-center pointer-events-none";
const BUILDING_SIZE =
  "relative w-[158vw] min-[501px]:w-[100vw] sm:w-[94vw] md:w-[88vw] lg:w-[82vw] max-w-[1550px] aspect-[2600/1600]";

const maskStyle = (gradient: string) => ({
  maskImage: gradient,
  WebkitMaskImage: gradient,
});

export default function CinematicExperience() {
  const containerRef = useRef<HTMLDivElement>(null);

  // Hero text refs
  const heroContentRef = useRef<HTMLDivElement>(null);
  const heroTitleRef = useRef<HTMLHeadingElement>(null);
  const heroSubRef = useRef<HTMLParagraphElement>(null);
  const heroCtaRef = useRef<HTMLDivElement>(null);

  // Building and the cloud bank covering its base
  const buildingUnitRef = useRef<HTMLDivElement>(null);
  const cloudBankRef = useRef<HTMLDivElement>(null);

  // FIND Logo refs
  const logoSectionRef = useRef<HTMLDivElement>(null);
  const findLogoTextRef = useRef<HTMLHeadingElement>(null);
  const logoSubtitleRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      // 1. Initial page load entrance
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
        (context) => {
          const { isMobile } = context.conditions as {
            isDesktop: boolean;
            isMobile: boolean;
          };

          const masterTl = gsap.timeline({
            scrollTrigger: {
              trigger: containerRef.current,
              start: "top top",
              end: isMobile ? "+=2600" : "+=3800",
              pin: true,
              scrub: 1,
              anticipatePin: 1,
            },
          });

          masterTl
            // Step 1: Fade out hero text
            .to(
              heroContentRef.current,
              { y: -80, opacity: 0, duration: 0.8, ease: "power2.inOut" },
              0
            )
            // Step 2: Building and cloud bank scroll up together and leave
            .to(
              [buildingUnitRef.current, cloudBankRef.current],
              isMobile
                ? { y: "-125vh", duration: 2.8, ease: "none" }
                : { yPercent: -155, duration: 2.8, ease: "none" },
              0
            )
            // Step 3: Reveal DREAMER while the clouds are mid-screen
            .fromTo(
              logoSectionRef.current,
              { opacity: 0, scale: 0.85 },
              { opacity: 1, scale: 1, duration: 0.8, ease: "power2.out" },
              1.0
            )
            .fromTo(
              logoSubtitleRef.current,
              { opacity: 0, y: 20 },
              { opacity: 1, y: 0, duration: 0.8, ease: "power2.out" },
              1.3
            )
            // Step 4: The picture inside the word scrolls with the page
            .fromTo(
              findLogoTextRef.current,
              { backgroundPosition: WORD_START },
              { backgroundPosition: WORD_END, duration: 3.2, ease: "none" },
              1.0
            );
        }
      );
    },
    { scope: containerRef }
  );

  return (
    // Stable outer wrapper: GSAP's pin-spacer is inserted inside it,
    // so the node React tracks in the parent page never moves.
    <div className="relative w-full">
      <div
        ref={containerRef}
        className="relative w-full h-screen overflow-hidden select-none bg-sky-300"
      >
        {/* 1. SKY BACKGROUND */}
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

        {/* 2. BUILDING (base fades out) */}
        <div ref={buildingUnitRef} className={`${BUILDING_POSITION} z-10`}>
          <div className={`${BUILDING_SIZE} drop-shadow-[0_25px_45px_rgba(15,23,42,0.18)]`}>
            <Image
              src="/images/Dreamer_building.png"
              alt="FIND Luxury Building in the Clouds"
              fill
              priority
              sizes="100vw"
              className="object-contain object-top"
              style={maskStyle(BUILDING_FADE)}
            />
          </div>
        </div>

        {/* 2b. FULL-WIDTH CLOUD BANK over the building base.
          The blend mode must stay on this animated wrapper to reach the sky. */}
        <div ref={cloudBankRef} className={`${BUILDING_POSITION} z-[15] mix-blend-screen`}>
          <div className={BUILDING_SIZE}>
            <div
              className="absolute left-1/2 -translate-x-1/2 top-[32%] min-[501px]:top-[36%] w-[150vw] min-[501px]:w-[130vw] h-[75%] min-[501px]:h-[60%]"
              style={maskStyle(CLOUD_FADE)}
            >
              <Image
                src="/images/cloud-center.webp"
                alt=""
                fill
                priority
                sizes="130vw"
                className="object-fill"
              />
              <div className="absolute left-[8%] inset-y-0 w-[50%]">
                <Image
                  src="/images/cloud-left.webp"
                  alt=""
                  fill
                  sizes="65vw"
                  className="object-cover"
                />
              </div>
              <div className="absolute right-[8%] inset-y-0 w-[50%]">
                <Image
                  src="/images/cloud-right.webp"
                  alt=""
                  fill
                  sizes="65vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>

        {/* 3. HERO SECTION */}
        <div
          ref={heroContentRef}
          className="absolute inset-0 flex flex-col items-center justify-start pt-[15vh] sm:pt-[14vh] md:pt-[16vh] text-center px-5 min-[501px]:px-6 pointer-events-auto z-30"
        >
          <h1
            ref={heroTitleRef}
            className="text-[36px] min-[390px]:text-[42px] sm:text-6xl md:text-7xl lg:text-[76px] font-bold text-neutral-900 tracking-tight leading-[1.08] max-w-5xl"
          >
            Find What Moves You
          </h1>
          <p
            ref={heroSubRef}
            className="mt-3 sm:mt-4 text-sm min-[390px]:text-base sm:text-lg md:text-xl text-neutral-700/90 font-normal tracking-wide max-w-xs min-[501px]:max-w-xl"
          >
            Expert agents. Real estate. A clear path to find what moves you.
          </p>
          <div ref={heroCtaRef} className="mt-5 sm:mt-7 flex items-center justify-center">
            <a
              href="#explore"
              className="group inline-flex items-center gap-2.5 px-5 py-2.5 sm:px-6 sm:py-3 rounded-full bg-neutral-900 text-white text-xs sm:text-sm font-medium tracking-wide shadow-md hover:bg-neutral-800 transition-all hover:scale-105 active:scale-95"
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

        {/* 4. THE DREAMER LOGO REVEAL */}
        <div
          ref={logoSectionRef}
          className="gpu-layer absolute inset-0 flex flex-col items-center justify-center text-center px-4 min-[501px]:px-6 pointer-events-none z-40 opacity-0"
        >
          <div className="relative z-10 flex flex-col items-center justify-center">
            <h2
              ref={findLogoTextRef}
              className={`${premiumFont.className} uppercase whitespace-nowrap select-none drop-shadow-[0_8px_24px_rgba(255,255,255,0.55)]`}
              style={{
                fontSize: "clamp(48px, 14.5vw, 270px)",
                lineHeight: 1.1,
                padding: "0 0.06em",
                backgroundImage: WORD_FILL,
                backgroundSize: "145% auto, 100% 100%",
                backgroundPosition: WORD_START,
                backgroundRepeat: "no-repeat",
                WebkitBackgroundClip: "text",
                backgroundClip: "text",
                color: "transparent",
                WebkitTextFillColor: "transparent",
              }}
            >
              Dreamer
            </h2>
            <div ref={logoSubtitleRef} className="mt-3 sm:mt-6 flex flex-col items-center gap-2">
              <p className="text-lg min-[390px]:text-xl sm:text-3xl md:text-4xl lg:text-5xl font-semibold uppercase text-neutral-900/90 tracking-[0.2em] font-sans">
                Real Estate
              </p>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-5 left-1/2 -translate-x-1/2 z-30 flex flex-col items-center gap-1.5 pointer-events-none opacity-50">
          <span className="text-[10px] uppercase tracking-widest text-neutral-700 font-semibold">
            Scroll
          </span>
          <div className="w-3.5 h-6 border-2 border-neutral-700/60 rounded-full flex justify-center pt-1">
            <div className="w-1 h-1.5 bg-neutral-700 rounded-full animate-bounce" />
          </div>
        </div>
      </div>
    </div>
  );
}