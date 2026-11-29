"use client";

import React, { useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

export default function LuxuryExperience() {
  const containerRef = useRef<HTMLDivElement>(null);
  const bottleRef = useRef<HTMLDivElement>(null);
  const bottleGlowRef = useRef<HTMLDivElement>(null);
  const heroContentRef = useRef<HTMLDivElement>(null);
  const storyContentRef = useRef<HTMLDivElement>(null);
  const notesContentRef = useRef<HTMLDivElement>(null);
  const showcaseContentRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      // Respect user's reduced motion preference
      const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      // Initial Entrance Animation
      const entranceTl = gsap.timeline({ defaults: { ease: "power3.out" } });

      entranceTl
        .fromTo(
          heroContentRef.current,
          { opacity: 0, y: 40 },
          { opacity: 1, y: 0, duration: 1.4, delay: 0.2 }
        )
        .fromTo(
          bottleRef.current,
          { opacity: 0, scale: 0.75, y: 50 },
          { opacity: 1, scale: 1, y: 0, duration: 1.6, ease: "power2.out" },
          "-=1.1"
        )
        .fromTo(
          bottleGlowRef.current,
          { opacity: 0, scale: 0.5 },
          { opacity: 0.85, scale: 1, duration: 2 },
          "-=1.4"
        );

      // Subtle ambient floating breathing loop for the perfume bottle
      if (!prefersReducedMotion) {
        gsap.to(bottleRef.current, {
          y: "-=16",
          rotation: 0.8,
          duration: 3.2,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });
      }

      // Responsive GSAP ScrollTrigger MatchMedia
      const mm = gsap.matchMedia();

      // Desktop & Tablet Animation Journey (>= 768px)
      mm.add("(min-width: 768px)", () => {
        // Main continuous scroll journey timeline
        // Journey: CENTRE (Hero) -> LEFT (Story) -> RIGHT (Fragrance/Ingredients) -> CENTRE (Final Showcase)
        const scrollTl = gsap.timeline({
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top top",
            end: "bottom bottom",
            scrub: 1.2,
            invalidateOnRefresh: true,
          },
        });

        // 1. Transition from HERO (Centre) to STORY (Left)
        // Bottle moves to the left side (x: -28vw), scales gently, slight tilt
        scrollTl
          .to(
            bottleRef.current,
            {
              x: "-28vw",
              y: "2vh",
              scale: 0.92,
              rotation: -4,
              ease: "power2.inOut",
            },
            0
          )
          .to(
            heroContentRef.current,
            {
              opacity: 0,
              y: -50,
              ease: "power1.in",
            },
            0
          )
          .fromTo(
            storyContentRef.current,
            { opacity: 0, x: 60 },
            { opacity: 1, x: 0, ease: "power2.out" },
            0.15
          );

        // 2. Transition from STORY (Left) to INGREDIENTS / NOTES (Right)
        // Bottle moves across screen from left to right (x: 27vw), subtle clockwise tilt
        scrollTl
          .to(
            bottleRef.current,
            {
              x: "27vw",
              y: "0vh",
              scale: 0.95,
              rotation: 4,
              ease: "power2.inOut",
            },
            0.35
          )
          .to(
            storyContentRef.current,
            {
              opacity: 0,
              x: -40,
              ease: "power1.in",
            },
            0.35
          )
          .fromTo(
            notesContentRef.current,
            { opacity: 0, x: -60 },
            { opacity: 1, x: 0, ease: "power2.out" },
            0.5
          );

        // 3. Transition from INGREDIENTS (Right) to SHOWCASE (Centre)
        // Bottle returns to center, upright rotation 0, scales up prominently for final presentation
        scrollTl
          .to(
            bottleRef.current,
            {
              x: "0vw",
              y: "-2vh",
              scale: 1.25,
              rotation: 0,
              ease: "power2.inOut",
            },
            0.7
          )
          .to(
            notesContentRef.current,
            {
              opacity: 0,
              x: 40,
              ease: "power1.in",
            },
            0.7
          )
          .fromTo(
            showcaseContentRef.current,
            { opacity: 0, y: 40 },
            { opacity: 1, y: 0, ease: "power2.out" },
            0.82
          );
      });

      // Mobile Animation Journey (< 768px)
      mm.add("(max-width: 767px)", () => {
        const scrollTlMobile = gsap.timeline({
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top top",
            end: "bottom bottom",
            scrub: 1,
            invalidateOnRefresh: true,
          },
        });

        // On mobile: keep bottle centered at optimal height and adjust scale/position to prevent text overlap
        scrollTlMobile
          .to(
            bottleRef.current,
            {
              y: "-12vh",
              scale: 0.72,
              rotation: -2,
              ease: "power1.inOut",
            },
            0
          )
          .to(heroContentRef.current, { opacity: 0, y: -30 }, 0)
          .fromTo(storyContentRef.current, { opacity: 0, y: 30 }, { opacity: 1, y: 0 }, 0.18)

          .to(
            bottleRef.current,
            {
              y: "-10vh",
              scale: 0.76,
              rotation: 2,
              ease: "power1.inOut",
            },
            0.38
          )
          .to(storyContentRef.current, { opacity: 0, y: -30 }, 0.38)
          .fromTo(notesContentRef.current, { opacity: 0, y: 30 }, { opacity: 1, y: 0 }, 0.52)

          .to(
            bottleRef.current,
            {
              y: "-4vh",
              scale: 0.95,
              rotation: 0,
              ease: "power1.inOut",
            },
            0.72
          )
          .to(notesContentRef.current, { opacity: 0, y: -30 }, 0.72)
          .fromTo(showcaseContentRef.current, { opacity: 0, y: 30 }, { opacity: 1, y: 0 }, 0.85);
      });
    },
    { scope: containerRef }
  );

  return (
    <div ref={containerRef} className="relative w-full bg-[#0a0a08] text-[#f4ece1]">
      {/* 
        ========================================================================
        PERSISTENT CONTINUOUS FLOATING BOTTLE LAYER (FIXED / PINNED VIEWPORT)
        One single continuous bottle element travelling across all 4 sections
        ========================================================================
      */}
      <div className="fixed inset-0 pointer-events-none z-30 flex items-center justify-center overflow-hidden">
        {/* Ambient atmospheric backdrop lighting that follows the bottle */}
        <div
          ref={bottleGlowRef}
          className="absolute w-[340px] md:w-[620px] h-[340px] md:h-[620px] rounded-full bg-gradient-to-tr from-[#c9a86a]/20 via-[#c87d55]/15 to-transparent blur-3xl pointer-events-none transition-transform duration-700"
        />

        {/* The single continuous floating perfume bottle */}
        <div
          ref={bottleRef}
          className="relative flex items-center justify-center will-change-transform drop-shadow-[0_25px_45px_rgba(0,0,0,0.85)] filter"
        >
          {/* Subtle reflection pedestal light on bottom */}
          <div className="absolute -bottom-8 w-48 md:w-72 h-8 bg-[#c9a86a]/15 rounded-[100%] blur-xl pointer-events-none" />

          <div className="relative w-[240px] h-[380px] sm:w-[300px] sm:h-[480px] md:w-[380px] md:h-[580px] lg:w-[440px] lg:h-[640px]">
            <Image
              src="/images/perfume_transparent.png"
              alt="Aura Éternelle Luxury Flacon"
              fill
              priority
              sizes="(max-width: 768px) 300px, (max-width: 1200px) 440px, 480px"
              className="object-contain drop-shadow-[0_15px_30px_rgba(201,168,106,0.18)]"
            />
          </div>
        </div>
      </div>

      {/* 
        ========================================================================
        SECTION 1 – HERO SECTION (Full-Screen)
        Bottle placed prominently in the centre
        ========================================================================
      */}
      <section
        id="hero"
        className="relative min-h-screen w-full flex flex-col justify-between items-center px-6 md:px-16 pt-28 pb-14 overflow-hidden"
      >
        {/* Hero Background using existing perfume_background.jpg */}
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/perfume_background.jpg"
            alt="Atmospheric Mist Background"
            fill
            priority
            quality={90}
            className="object-cover object-center opacity-30 filter saturate-75 brightness-75 scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a08]/80 via-transparent to-[#0a0a08]" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-transparent via-[#0a0a08]/40 to-[#0a0a08]" />
        </div>

        {/* Hero Header Tag */}
        <div className="relative z-10 flex flex-col items-center text-center">
          <div className="inline-flex items-center space-x-3 px-4 py-1.5 rounded-full border border-[#c9a86a]/30 bg-[#c9a86a]/5 backdrop-blur-sm mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-[#c9a86a] animate-pulse" />
            <span className="text-[10px] md:text-xs uppercase tracking-[0.3em] text-[#d4af37] font-sans-luxury">
              Haute Parfumerie • Édition Rare
            </span>
          </div>
        </div>

        {/* Hero Center Text (flanking or backing the center bottle) */}
        <div
          ref={heroContentRef}
          className="relative z-20 w-full max-w-5xl flex flex-col items-center text-center my-auto px-4"
        >
          <p className="text-xs md:text-sm uppercase tracking-[0.4em] text-[#c9a86a] mb-3 font-sans-luxury">
            Sculpted by Light & Scent
          </p>
          <h1 className="text-4xl sm:text-6xl md:text-8xl lg:text-9xl font-serif-luxury font-light tracking-tight text-[#f9f6f0] leading-[1.05] mb-6">
            AURA <span className="italic font-normal text-[#e6cb95]">ÉTERNELLE</span>
          </h1>

          <p className="max-w-xl text-sm md:text-base text-[#a39e93] font-sans-luxury font-light tracking-wide leading-relaxed mb-8">
            A luminous composition of solar amber, velvet iris, and smoked rare oud.
            Crafted for those who walk through eternity leaving an indelible golden imprint.
          </p>

          <div className="flex flex-col sm:flex-row items-center gap-4 pt-2">
            <button
              onClick={() => {
                const el = document.getElementById("story");
                el?.scrollIntoView({ behavior: "smooth" });
              }}
              className="group relative px-8 py-3.5 rounded-full bg-[#c9a86a] text-[#0a0a08] font-sans-luxury text-xs uppercase tracking-[0.25em] font-medium transition-all duration-300 hover:bg-[#dfc48e] hover:shadow-[0_0_30px_rgba(201,168,106,0.35)]"
            >
              Explore Scent Journey
            </button>
            <button
              onClick={() => {
                const el = document.getElementById("showcase");
                el?.scrollIntoView({ behavior: "smooth" });
              }}
              className="px-8 py-3.5 rounded-full border border-[#c9a86a]/30 text-[#f4ece1] font-sans-luxury text-xs uppercase tracking-[0.25em] transition-all duration-300 hover:border-[#c9a86a] hover:bg-[#c9a86a]/10"
            >
              Reserve Bottle
            </button>
          </div>
        </div>

        {/* Hero Scroll Indicator */}
        <div className="relative z-10 flex flex-col items-center space-y-3 opacity-70 hover:opacity-100 transition-opacity">
          <span className="text-[10px] uppercase tracking-[0.3em] text-[#8e897e] font-sans-luxury">
            Scroll to Travel
          </span>
          <div className="w-[1px] h-10 bg-gradient-to-b from-[#c9a86a] to-transparent animate-pulse" />
        </div>
      </section>

      {/* 
        ========================================================================
        SECTION 2 – PRODUCT STORY (Full-Screen)
        Bottle travels to LEFT side; content displayed on the RIGHT side
        ========================================================================
      */}
      <section
        id="story"
        className="relative min-h-screen w-full flex items-center justify-end px-6 md:px-16 lg:px-24 py-24 overflow-hidden border-t border-[#1a1916]"
      >
        {/* Section 2 Background featuring perfume_image.jpg */}
        <div className="absolute inset-0 z-0 opacity-20">
          <Image
            src="/images/perfume_image.jpg"
            alt="Perfume Philosophy Background"
            fill
            quality={90}
            className="object-cover object-left filter brightness-50 contrast-125"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0a0a08] via-[#0a0a08]/90 to-[#0a0a08]/80" />
        </div>

        {/* Section 2 Right Side Content */}
        <div
          ref={storyContentRef}
          className="relative z-20 w-full md:w-1/2 lg:w-5/12 flex flex-col items-start text-left mt-44 md:mt-0"
        >
          <div className="flex items-center space-x-3 mb-4">
            <span className="text-xs uppercase tracking-[0.3em] text-[#c9a86a] font-sans-luxury">
              Chapter I — The Genesis
            </span>
            <div className="w-12 h-[1px] bg-[#c9a86a]/40" />
          </div>

          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-serif-luxury font-light text-[#f9f6f0] leading-tight mb-6">
            A Symphony of <br />
            <span className="italic text-[#dfc48e]">Time & Alchemy</span>
          </h2>

          <p className="text-[#a39e93] text-sm md:text-base font-sans-luxury font-light leading-relaxed mb-6">
            Born in the mist of high-altitude Grasse orchards, Aura Éternelle captures
            the delicate balance between ephemeral dawn and eternal evening. Every flacon
            undergoes a two-year maturation in French limousin oak, allowing its botanical
            molecules to interlock seamlessly.
          </p>

          <p className="text-[#8e897e] text-xs md:text-sm font-sans-luxury font-light leading-relaxed mb-8">
            The bottle’s architectural silhouette pays homage to classical Parisian obelisks,
            holding a heavy-weighted base of crystal glass that magnifies amber refraction
            as sunlight cascades through each angle.
          </p>

          <div className="grid grid-cols-2 gap-6 w-full pt-4 border-t border-[#252420]">
            <div>
              <p className="text-2xl md:text-3xl font-serif-luxury text-[#e6cb95]">730</p>
              <p className="text-[11px] uppercase tracking-[0.2em] text-[#8e897e] mt-1 font-sans-luxury">
                Days of Maturation
              </p>
            </div>
            <div>
              <p className="text-2xl md:text-3xl font-serif-luxury text-[#e6cb95]">98.4%</p>
              <p className="text-[11px] uppercase tracking-[0.2em] text-[#8e897e] mt-1 font-sans-luxury">
                Natural Botanicals
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 
        ========================================================================
        SECTION 3 – INGREDIENTS / FRAGRANCE (Full-Screen)
        Bottle travels to RIGHT side; content displayed on the LEFT side
        ========================================================================
      */}
      <section
        id="notes"
        className="relative min-h-screen w-full flex items-center justify-start px-6 md:px-16 lg:px-24 py-24 overflow-hidden border-t border-[#1a1916]"
      >
        {/* Section 3 Background featuring perfume_product.jpg */}
        <div className="absolute inset-0 z-0 opacity-25">
          <Image
            src="/images/perfume_product.jpg"
            alt="Deep Botanical Backdrop"
            fill
            quality={90}
            className="object-cover object-right filter brightness-60 contrast-110"
          />
          <div className="absolute inset-0 bg-gradient-to-l from-[#0a0a08] via-[#0a0a08]/85 to-[#0a0a08]/95" />
        </div>

        {/* Section 3 Left Side Content */}
        <div
          ref={notesContentRef}
          className="relative z-20 w-full md:w-1/2 lg:w-5/12 flex flex-col items-start text-left mb-44 md:mb-0"
        >
          <div className="flex items-center space-x-3 mb-4">
            <span className="text-xs uppercase tracking-[0.3em] text-[#c9a86a] font-sans-luxury">
              Chapter II — Olfactory Architecture
            </span>
            <div className="w-12 h-[1px] bg-[#c9a86a]/40" />
          </div>

          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-serif-luxury font-light text-[#f9f6f0] leading-tight mb-6">
            The Notes of <br />
            <span className="italic text-[#dfc48e]">Pure Intoxication</span>
          </h2>

          <p className="text-[#a39e93] text-sm md:text-base font-sans-luxury font-light leading-relaxed mb-8">
            An evolving fragrance pyramid crafted by master noses in Grasse and Florence,
            releasing distinct aromatic accords as body temperature fluctuates.
          </p>

          {/* Olfactory Notes Stack */}
          <div className="w-full space-y-4">
            <div className="p-4 rounded-xl bg-[#141411]/80 border border-[#26241f] backdrop-blur-sm transition-colors hover:border-[#c9a86a]/40">
              <div className="flex items-center justify-between mb-1">
                <span className="text-[11px] uppercase tracking-[0.25em] text-[#c9a86a] font-sans-luxury">
                  Top Accord
                </span>
                <span className="text-[10px] text-[#7d7970] font-sans-luxury">0 – 30 Minutes</span>
              </div>
              <h3 className="text-lg font-serif-luxury text-[#f4ece1]">
                Calabrian Bergamot & Sun-Drenched Neroli
              </h3>
              <p className="text-xs text-[#8e897e] font-sans-luxury font-light mt-1">
                Vibrant, luminous citrus crystals intertwined with dew-kissed pink peppercorn.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-[#141411]/80 border border-[#26241f] backdrop-blur-sm transition-colors hover:border-[#c9a86a]/40">
              <div className="flex items-center justify-between mb-1">
                <span className="text-[11px] uppercase tracking-[0.25em] text-[#c9a86a] font-sans-luxury">
                  Heart Accord
                </span>
                <span className="text-[10px] text-[#7d7970] font-sans-luxury">1 – 4 Hours</span>
              </div>
              <h3 className="text-lg font-serif-luxury text-[#f4ece1]">
                Florentine Orris Butter & Golden Amber Resin
              </h3>
              <p className="text-xs text-[#8e897e] font-sans-luxury font-light mt-1">
                Velvety, powdery warmth with subtle undertones of Damascus rose petal.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-[#141411]/80 border border-[#26241f] backdrop-blur-sm transition-colors hover:border-[#c9a86a]/40">
              <div className="flex items-center justify-between mb-1">
                <span className="text-[11px] uppercase tracking-[0.25em] text-[#c9a86a] font-sans-luxury">
                  Base Accord
                </span>
                <span className="text-[10px] text-[#7d7970] font-sans-luxury">6 – 18 Hours</span>
              </div>
              <h3 className="text-lg font-serif-luxury text-[#f4ece1]">
                Smoked Madagascar Bourbon Vanilla & Aged Cedarwood
              </h3>
              <p className="text-xs text-[#8e897e] font-sans-luxury font-light mt-1">
                An intoxicating, sillage-rich trail that lingers upon skin like silk velvet.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 
        ========================================================================
        SECTION 4 – FINAL PRODUCT SHOWCASE (Full-Screen)
        Bottle returns to CENTRE with increased scale; final presentation & CTA
        ========================================================================
      */}
      <section
        id="showcase"
        className="relative min-h-screen w-full flex flex-col justify-between items-center px-6 md:px-16 py-24 overflow-hidden border-t border-[#1a1916]"
      >
        {/* Ambient atmospheric backdrop */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-radial from-[#1e1c16]/50 via-[#0a0a08] to-[#0a0a08]" />
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-64 bg-[#c9a86a]/10 blur-[120px] pointer-events-none" />
        </div>

        {/* Section 4 Top Title */}
        <div className="relative z-10 flex flex-col items-center text-center pt-8">
          <span className="text-xs uppercase tracking-[0.35em] text-[#c9a86a] font-sans-luxury mb-2">
            Chapter III — The Obelisk
          </span>
          <h2 className="text-3xl sm:text-5xl md:text-6xl font-serif-luxury font-light text-[#f9f6f0]">
            The Masterpiece in Hand
          </h2>
        </div>

        {/* Section 4 Bottom Presentation Content */}
        <div
          ref={showcaseContentRef}
          className="relative z-20 w-full max-w-3xl flex flex-col items-center text-center mt-auto pb-8"
        >
          <div className="inline-block px-5 py-2 rounded-full border border-[#c9a86a]/30 bg-[#161512]/90 backdrop-blur-md mb-6 shadow-xl">
            <span className="text-xs uppercase tracking-[0.25em] text-[#f4ece1] font-sans-luxury">
              Limited First Bottling • 500 Numbered Flacons
            </span>
          </div>

          <p className="max-w-xl text-sm md:text-base text-[#a39e93] font-sans-luxury font-light leading-relaxed mb-8">
            Presented in an obsidian silk-lined coffret with a bespoke brass travel atomiser
            and handwritten Certificate of Provenance signed by the maître parfumeur.
          </p>

          <div className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto">
            <button className="w-full sm:w-auto px-10 py-4 rounded-full bg-[#c9a86a] text-[#0a0a08] font-sans-luxury text-xs uppercase tracking-[0.25em] font-medium transition-all duration-300 hover:bg-[#dfc48e] hover:shadow-[0_0_35px_rgba(201,168,106,0.45)]">
              Acquire Flacon — $380
            </button>
            <button className="w-full sm:w-auto px-10 py-4 rounded-full border border-[#c9a86a]/30 text-[#f4ece1] font-sans-luxury text-xs uppercase tracking-[0.25em] transition-all duration-300 hover:border-[#c9a86a] hover:bg-[#c9a86a]/10 backdrop-blur-sm">
              Request Discovery Sample
            </button>
          </div>

          <div className="flex items-center space-x-8 text-[11px] text-[#757168] uppercase tracking-[0.2em] font-sans-luxury mt-8">
            <span>Complimentary Worldwide Courier</span>
            <span>•</span>
            <span>Bespoke Monogramming</span>
          </div>
        </div>

        {/* Footer info */}
        <div className="relative z-10 w-full border-t border-[#1a1916] pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-[#6e6a62] font-sans-luxury font-light">
          <p>© 2026 AURA ÉTERNELLE. All rights reserved.</p>
          <div className="flex items-center space-x-6 mt-4 sm:mt-0">
            <a href="#hero" className="hover:text-[#c9a86a] transition-colors">
              Return to Top ↑
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
