"use client";

import { useRef } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

export default function FinalCTA() {
  const sectionRef = useRef<HTMLElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const parallaxRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const section = sectionRef.current;
      const frame = frameRef.current;
      const parallax = parallaxRef.current;
      if (!section || !frame || !parallax) return;

      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const headingLines = section.querySelectorAll<HTMLElement>("[data-cta-line]");
        const staggerItems = section.querySelectorAll<HTMLElement>("[data-cta-stagger]");

        // 1. Gradual transition from HowItWorks (#ebeae7) into deep cinematic obsidian (#080808)
        gsap.fromTo(
          section,
          { backgroundColor: "#ebeae7" },
          {
            backgroundColor: "#080808",
            ease: "none",
            scrollTrigger: {
              trigger: section,
              start: "top 95%",
              end: "top 35%",
              scrub: true,
            },
          }
        );

        // 2. Luxury residence image slowly reveals & expands via clip-path + subtle scale
        gsap.fromTo(
          frame,
          {
            clipPath: "inset(14% 10% 14% 10% round 12px)",
            opacity: 0.2,
          },
          {
            clipPath: "inset(0% 0% 0% 0% round 0px)",
            opacity: 1,
            ease: "power2.out",
            scrollTrigger: {
              trigger: section,
              start: "top 88%",
              end: "top 12%",
              scrub: 1,
            },
          }
        );

        // 3. Subtle background parallax & scale depth across scroll
        gsap.fromTo(
          parallax,
          { yPercent: -6, scale: 1.08 },
          {
            yPercent: 6,
            scale: 1.0,
            ease: "none",
            scrollTrigger: {
              trigger: section,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          }
        );

        // 4. Line-by-line heading + staggered supporting text & CTA buttons
        const textTl = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: "top 68%",
            toggleActions: "play none none reverse",
          },
        });

        textTl
          .fromTo(
            headingLines,
            { yPercent: 115, opacity: 0 },
            {
              yPercent: 0,
              opacity: 1,
              stagger: 0.14,
              duration: 0.9,
              ease: "power3.out",
            },
            0
          )
          .fromTo(
            staggerItems,
            { y: 24, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              stagger: 0.12,
              duration: 0.75,
              ease: "power3.out",
            },
            0.28
          );
      });

      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set(section, { backgroundColor: "#080808" });
        gsap.set(frame, { clipPath: "inset(0% 0% 0% 0%)", opacity: 1 });
        gsap.set(parallax, { yPercent: 0, scale: 1 });
      });
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="cta"
      ref={sectionRef}
      className="relative z-30 w-full min-h-[100svh] bg-[#ebeae7] text-white overflow-hidden flex items-center justify-center py-24 px-5 sm:py-28 sm:px-12"
    >
      {/* Expanding Architectural Photograph Frame */}
      <div
        ref={frameRef}
        className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none"
      >
        <div
          ref={parallaxRef}
          className="absolute -inset-y-[8%] inset-x-0 will-change-transform"
        >
          <Image
            src="/images/cta-residence.webp"
            alt="Cantilevered architectural residence at twilight"
            fill
            sizes="100vw"
            className="object-cover object-center"
            quality={92}
          />
        </div>

        {/* Cinematic dark gradient overlays for contrast & seamless edge transitions */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/45 to-[#080808]" />
        <div className="absolute inset-0 bg-radial from-transparent via-black/20 to-black/60" />
      </div>

      {/* Centered Editorial Content & Usable CTAs */}
      <div className="relative z-20 max-w-4xl mx-auto text-center flex flex-col items-center">
        <span
          data-cta-stagger
          className="text-[11px] font-medium uppercase tracking-[0.3em] text-neutral-300/90 mb-6"
        >
          Private Advisory
        </span>

        <h2 className="text-[32px] min-[390px]:text-[38px] sm:text-6xl md:text-7xl font-semibold tracking-tight leading-[1.08] text-white">
          <span className="block overflow-hidden pb-1">
            <span data-cta-line className="block will-change-transform">
              Your Dream Home Is
            </span>
          </span>
          <span className="block overflow-hidden pb-2">
            <span data-cta-line className="block will-change-transform">
              Just One Step Away.
            </span>
          </span>
        </h2>

        <p
          data-cta-stagger
          className="mt-5 sm:mt-6 text-sm min-[390px]:text-base sm:text-xl font-light text-neutral-200/90 max-w-xl leading-relaxed"
        >
          Let&apos;s find a place that feels like yours.
        </p>

        {/* Action Buttons — Always unobstructed & clickable */}
        <div
          data-cta-stagger
          className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto"
        >
          <a
            href="#properties"
            className="group w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 rounded-full bg-white text-neutral-950 text-xs sm:text-sm uppercase tracking-[0.18em] font-semibold shadow-lg hover:bg-neutral-200 transition-all active:scale-95"
          >
            <span>Find a Property</span>
            <svg
              className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1"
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
          </a>

          <a
            href="#contact"
            className="group w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 rounded-full border border-white/35 bg-black/35 backdrop-blur-md text-white text-xs sm:text-sm uppercase tracking-[0.18em] font-medium hover:bg-white/15 hover:border-white/70 transition-all active:scale-95"
          >
            <span>Talk to an Expert</span>
          </a>
        </div>
      </div>

      {/* Bottom smooth gradient melt into the dark footer */}
      <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-b from-transparent to-[#080808] z-10" />
    </section>
  );
}
