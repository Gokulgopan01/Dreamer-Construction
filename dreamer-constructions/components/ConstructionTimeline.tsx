"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface ConstructionStage {
  number: string;
  title: string;
  subtitle: string;
}

const CONSTRUCTION_STAGES: ConstructionStage[] = [
  {
    number: "01",
    title: "Cleared Coastal Site",
    subtitle: "Graded earth plot positioned along the coastal horizon.",
  },
  {
    number: "02",
    title: "Reinforced Foundation",
    subtitle: "Deep structural footings and poured concrete podium slab.",
  },
  {
    number: "03",
    title: "Structural Core & Columns",
    subtitle: "Shear cores and vertical steel framing rise skyward.",
  },
  {
    number: "04",
    title: "Sequential Floor Slabs",
    subtitle: "Ten cantilevered decks engineered level by level.",
  },
  {
    number: "05",
    title: "Glazing & Curved Balconies",
    subtitle: "Acoustic glass curtain wall and sculpted white ribbons.",
  },
  {
    number: "06",
    title: "Landscaping & Surroundings",
    subtitle: "Coastal palms, terraces and reflecting water frame the tower.",
  },
  {
    number: "07",
    title: "Completed Residence",
    subtitle: "The finished tower, lit against the evening coast.",
  },
];

/* Files in public/images/construction/ (match the extensions to your files) */
const IMAGES = {
  land: "/images/construction/empty-land.webp",
  tower: "/images/construction/tower-only.webp",
  landscaping: "/images/construction/landscaping-terrace.webp",
  completed: "/images/construction/completed-building.webp",
};

/* Timeline time at which stages 02 to 07 begin */
const STAGE_STARTS = [0.8, 2, 3.4, 5.6, 7.8, 8.8];

// Measured floor deck Y coordinates inside the 1376x768 coordinate frame (bottom-up: Floor 1 -> Floor 10)
const FLOOR_Y_LEVELS = [542, 496, 450, 404, 358, 312, 266, 220, 174, 128];
const COLUMN_X_POSITIONS = [540, 594, 646, 742, 794, 848];

export default function ConstructionTimeline() {
  const sectionRef = useRef<HTMLElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<HTMLDivElement>(null);

  const foundationRef = useRef<SVGGElement>(null);
  const coreRef = useRef<SVGGElement>(null);
  const floorRefs = useRef<(SVGGElement | null)[]>([]);
  const facadeWireRef = useRef<SVGGElement>(null);
  const towerLayerRef = useRef<HTMLDivElement>(null);
  const landscapingLayerRef = useRef<HTMLDivElement>(null);
  const completedLayerRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);

  const [activeStageIndex, setActiveStageIndex] = useState(0);
  const activeStageRef = useRef(0);

  useGSAP(
    () => {
      const pinEl = pinRef.current;
      if (!pinEl) return;

      const mm = gsap.matchMedia();

      mm.add(
        {
          isDesktop: "(min-width: 768px) and (prefers-reduced-motion: no-preference)",
          isMobile: "(max-width: 767px) and (prefers-reduced-motion: no-preference)",
        },
        (context) => {
          const { isMobile } = context.conditions as {
            isDesktop: boolean;
            isMobile: boolean;
          };

          const q = gsap.utils.selector(sectionRef);
          const floors = floorRefs.current.filter(Boolean);

          const tl = gsap.timeline({
            defaults: { ease: "none" },
            scrollTrigger: {
              trigger: pinEl,
              start: "top top",
              end: isMobile ? "+=3600" : "+=6000",
              pin: true,
              scrub: true, // progress is locked to the scroll position, with no catch-up
              anticipatePin: 1,
              invalidateOnRefresh: true,
            },
          onUpdate: () => {
            gsap.set(progressBarRef.current, { scaleX: tl.progress() });
            const idx = STAGE_STARTS.filter((start) => tl.time() >= start).length;
            if (idx !== activeStageRef.current) {
              activeStageRef.current = idx;
              setActiveStageIndex(idx);
            }
          },
        });

        // 01: empty plot (0 to 0.8), with a very slow camera push
        tl.fromTo(sceneRef.current, { scale: 1 }, { scale: 1.02, duration: 10 }, 0)

          // 02: survey line, footings, then the podium slab
          .set(foundationRef.current, { autoAlpha: 1 }, 0.8)
          .fromTo(q("[data-survey]"), { scaleX: 0, svgOrigin: "694 582" }, { scaleX: 1, duration: 0.4 }, 0.8)
          .fromTo(q("[data-footing]"), { autoAlpha: 0, y: -22 }, { autoAlpha: 1, y: 0, duration: 0.3, stagger: 0.08 }, 1.0)
          .fromTo(q("[data-podium]"), { scaleX: 0, svgOrigin: "694 578" }, { scaleX: 1, duration: 0.45 }, 1.5)

          // 03: concrete core and steel columns rise out of the ground
          .set(coreRef.current, { autoAlpha: 1 }, 2)
          .fromTo(q("[data-core]"), { scaleY: 0, svgOrigin: "694 572" }, { scaleY: 1, duration: 1.1 }, 2)
          .fromTo(q("[data-column]"), { scaleY: 0, svgOrigin: "694 572" }, { scaleY: 1, duration: 0.9, stagger: 0.1 }, 2);

        // 04: floor slabs, bottom to top
        floors.forEach((floor, i) => {
          tl.fromTo(
            floor,
            { autoAlpha: 0, scaleX: 0.2, y: 14, svgOrigin: `694 ${FLOOR_Y_LEVELS[i]}` },
            { autoAlpha: 1, scaleX: 1, y: 0, duration: 0.3, ease: "power2.out" },
            3.4 + i * 0.21
          );
        });

        // 05: windows and balconies floor by floor, then the glass facade
        tl.set(facadeWireRef.current, { autoAlpha: 1 }, 5.6)
          .fromTo(q("[data-balcony]"), { autoAlpha: 0, y: 8 }, { autoAlpha: 1, y: 0, duration: 0.25, stagger: 0.07 }, 5.6)
          .fromTo(
            towerLayerRef.current,
            { autoAlpha: 0 },
            { autoAlpha: 1, duration: 0.2 },
            6.1
          )
          // starts at ground level (80% down the frame) and climbs
          .fromTo(
            towerLayerRef.current,
            { clipPath: "inset(80% 0% 0% 0%)" },
            { clipPath: "inset(0% 0% 0% 0%)", duration: 1.6 },
            6.1
          )
          .to(
            [foundationRef.current, coreRef.current, facadeWireRef.current, ...floors],
            { autoAlpha: 0, duration: 0.35 },
            7.45
          )

          // 06: landscaping spreads outward from the base of the tower
          .fromTo(
            landscapingLayerRef.current,
            { autoAlpha: 0, y: 24, clipPath: "inset(0% 50% 0% 50%)" },
            { autoAlpha: 1, y: 0, clipPath: "inset(0% 0% 0% 0%)", duration: 0.9 },
            7.8
          )

          // 07: the finished building, then a short hold
          .fromTo(completedLayerRef.current, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.7 }, 8.8)
          .to({}, { duration: 0.5 }, 9.5);
      });

      // Reduced-motion fallback: display completed luxury building immediately
      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set(completedLayerRef.current, { autoAlpha: 1 });
        setActiveStageIndex(CONSTRUCTION_STAGES.length - 1);
      });
    },
    { scope: sectionRef }
  );

  const currentStage = CONSTRUCTION_STAGES[activeStageIndex];

  return (
    <section
      ref={sectionRef}
      aria-label="Property building construction animation"
      className="relative z-30 w-full bg-[#0b121c] text-white select-none"
    >
      {/* Stable 100vh pinned construction viewport */}
      <div
        ref={pinRef}
        className="relative w-full h-screen overflow-hidden"
      >
        {/* Soft backdrop that fills the sides of very wide screens */}
        <div className="absolute inset-0">
          <Image src={IMAGES.land} alt="" fill sizes="50vw" className="scale-110 object-cover blur-xl" />
        </div>

        {/* Locked 1376:768 stage: all layers share exact coordinates. It covers normal
            screens, stays nearly full height on wide ones so nothing is cut off,
            and uses a larger, centred crop with faded edges on portrait screens. */}
        <div
          ref={sceneRef}
          className="absolute aspect-[1376/768] will-change-transform w-[min(max(100vw,100vh*1376/768),104vh*1376/768)] left-[calc((100vw-min(max(100vw,100vh*1376/768),104vh*1376/768))/2)] top-[calc((100vh-min(max(100vh,100vw*768/1376),104vh))/2)] [@media(min-aspect-ratio:187/100)]:[mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)] portrait:w-[230vw] portrait:left-[-65vw] portrait:top-[30vh] portrait:[mask-image:linear-gradient(to_bottom,transparent,black_10%,black_88%,transparent)]"
        >
          {/* LAYER 1: EMPTY LAND BACKGROUND */}
          <Image
            src={IMAGES.land}
            alt="Cleared coastal real estate development plot"
            fill
            priority
            sizes="100vw"
            className="object-cover"
            quality={92}
          />

          {/* LAYER 2: PRECISION ARCHITECTURAL SVG CONSTRUCTION STAGES */}
          <svg
            viewBox="0 0 1376 768"
            className="absolute inset-0 w-full h-full pointer-events-none z-10"
            preserveAspectRatio="xMidYMid slice"
          >
            {/* 2A. FOUNDATION & EXCAVATION PODIUM */}
            <g ref={foundationRef} className="invisible opacity-0">
              {/* Survey boundary lines */}
              <line
                data-survey
                x1="430"
                y1="582"
                x2="960"
                y2="582"
                stroke="#e2e8f0"
                strokeWidth="1.2"
                strokeDasharray="6 6"
                opacity="0.7"
              />
              {/* Underground footing piers */}
              {COLUMN_X_POSITIONS.map((cx) => (
                <rect
                  data-footing
                  key={`footing-${cx}`}
                  x={cx - 10}
                  y="584"
                  width="20"
                  height="26"
                  fill="#475569"
                  stroke="#cbd5e1"
                  strokeWidth="1"
                  opacity="0.9"
                />
              ))}
              {/* Main reinforced concrete podium slab */}
              <rect
                data-podium
                x="514"
                y="570"
                width="360"
                height="16"
                rx="2"
                fill="#94a3b8"
                stroke="#f8fafc"
                strokeWidth="1.5"
              />
              {/* Ground survey pin markers */}
              <circle cx="514" cy="582" r="4" fill="#fbbf24" />
              <circle cx="874" cy="582" r="4" fill="#fbbf24" />
            </g>

            {/* 2B. STRUCTURAL CORE & VERTICAL STEEL COLUMNS */}
            <g ref={coreRef} className="invisible opacity-0">
              {/* Twin central elevator & shear concrete core */}
              <g data-core>
                <rect
                  x="638"
                  y="92"
                  width="112"
                  height="480"
                  fill="rgba(51, 65, 85, 0.55)"
                  stroke="#e2e8f0"
                  strokeWidth="1.5"
                />
                <line
                  x1="694"
                  y1="92"
                  x2="694"
                  y2="572"
                  stroke="#94a3b8"
                  strokeWidth="1"
                  strokeDasharray="4 4"
                />
              </g>
              {/* Primary steel columns */}
              {COLUMN_X_POSITIONS.map((cx) => (
                <line
                  data-column
                  key={`col-${cx}`}
                  x1={cx}
                  y1="92"
                  x2={cx}
                  y2="572"
                  stroke="#f1f5f9"
                  strokeWidth="3"
                  opacity="0.85"
                />
              ))}
            </g>

            {/* 2C. SEQUENTIAL FLOOR SLABS (FLOORS 01 TO 10) */}
            {FLOOR_Y_LEVELS.map((y, idx) => (
              <g
                key={`floor-${idx}`}
                ref={(el) => {
                  floorRefs.current[idx] = el;
                }}
                className="invisible opacity-0"
              >
                {/* Structural floor slab */}
                <rect
                  x="528"
                  y={y}
                  width="332"
                  height="9"
                  rx="3"
                  fill="#e2e8f0"
                  stroke="#ffffff"
                  strokeWidth="1"
                />
                {/* Technical floor level indicator tick */}
                <line
                  x1="504"
                  y1={y + 4}
                  x2="522"
                  y2={y + 4}
                  stroke="#94a3b8"
                  strokeWidth="1"
                />
                <text
                  x="476"
                  y={y + 8}
                  fill="#e2e8f0"
                  fontSize="10"
                  fontFamily="monospace"
                  letterSpacing="1"
                >
                  {`F${String(idx + 1).padStart(2, "0")}`}
                </text>
              </g>
            ))}

            {/* 2D. CURVED BALCONY SPLINES & WINDOW MULLION GRID */}
            <g ref={facadeWireRef} className="invisible opacity-0">
              {FLOOR_Y_LEVELS.map((y, idx) => (
                <g data-balcony key={`balcony-wire-${idx}`}>
                  {/* Curved architectural balcony spline */}
                  <path
                    d={`M 526 ${y + 2} C 590 ${y + 2}, 630 ${y + 18}, 694 ${y + 18
                      } C 758 ${y + 18}, 798 ${y + 2}, 862 ${y + 2}`}
                    fill="none"
                    stroke="#ffffff"
                    strokeWidth="2.5"
                    opacity="0.9"
                  />
                  {/* Warm interior window glow tint */}
                  <rect
                    x="538"
                    y={y - 34}
                    width="312"
                    height="32"
                    fill="rgba(251, 191, 36, 0.14)"
                  />
                </g>
              ))}
            </g>
          </svg>

          {/* LAYER 3: TRANSPARENT REAL TOWER FACADE (Windows & Curved Balconies) */}
          <div
            ref={towerLayerRef}
            className="absolute inset-0 pointer-events-none z-20 invisible opacity-0"
          >
            <Image
              src={IMAGES.tower}
              alt="Luxury curved glass tower structure"
              fill
              sizes="100vw"
              className="object-cover"
              quality={92}
            />
          </div>

          {/* LAYER 4: LANDSCAPING, PALMS & REFLECTING WATER TERRACE */}
          <div
            ref={landscapingLayerRef}
            className="absolute inset-0 pointer-events-none z-30 invisible opacity-0 will-change-transform"
          >
            <Image
              src={IMAGES.landscaping}
              alt="Coastal palms and reflecting terrace landscaping"
              fill
              sizes="100vw"
              className="object-cover"
              quality={92}
            />
          </div>

          {/* LAYER 5: FINAL SEAMLESS COMPLETED LUXURY BUILDING */}
          <div
            ref={completedLayerRef}
            className="absolute inset-0 pointer-events-none z-40 invisible opacity-0"
          >
            <Image
              src={IMAGES.completed}
              alt="Completed luxury residential tower at twilight"
              fill
              sizes="100vw"
              className="object-cover"
              quality={92}
            />
          </div>
        </div>

        {/* Subtle Top/Bottom Vignettes for HUD Readability */}
        <div className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-black/60 to-transparent z-40" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-black/75 to-transparent z-40" />

        {/* TOP-LEFT EDITORIAL HUD */}
        <div className="absolute top-16 min-[501px]:top-24 left-5 right-5 sm:right-auto sm:left-12 z-50 max-w-md pointer-events-none">
          <span className="text-[10px] min-[501px]:text-[11px] font-mono uppercase tracking-[0.24em] text-amber-200/90">
            Construction Sequence · {currentStage.number} / {String(CONSTRUCTION_STAGES.length).padStart(2, "0")}
          </span>
          <h2 className="mt-1.5 min-[501px]:mt-2 text-xl min-[390px]:text-2xl sm:text-4xl font-semibold tracking-tight text-white">
            {currentStage.title}
          </h2>
          <p className="mt-1 min-[501px]:mt-1.5 text-xs sm:text-sm text-neutral-200/85 font-light leading-relaxed">
            {currentStage.subtitle}
          </p>
        </div>

        {/* BOTTOM TIMELINE MILESTONES & SCRUB BAR */}
        <div className="absolute bottom-5 sm:bottom-8 inset-x-5 sm:inset-x-12 z-50 pointer-events-none">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-7 gap-2 mb-3 text-[10px] uppercase tracking-[0.18em]">
              {CONSTRUCTION_STAGES.map((stage, idx) => {
                const isActive = idx === activeStageIndex;
                const isDone = idx < activeStageIndex;
                return (
                  <div
                    key={stage.number}
                    className={`transition-opacity duration-300 ${isActive
                      ? "opacity-100 text-white font-semibold"
                      : isDone
                        ? "opacity-60 text-neutral-300"
                        : "opacity-35 text-neutral-400"
                      }`}
                  >
                    <span className="mr-1.5 font-mono">{stage.number}</span>
                    <span className="hidden lg:inline">{stage.title}</span>
                  </div>
                );
              })}
            </div>
            <div className="w-full h-[2px] bg-white/20 overflow-hidden">
              <div
                ref={progressBarRef}
                className="w-full h-full bg-white origin-left"
                style={{ transform: "scaleX(0)" }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}