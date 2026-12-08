"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface RoomHighlight {
  id: string;
  number: string;
  name: string;
  area: string;
  description: string;
  // Exact percentages relative to the 1376x768 floorplan coordinate space
  box: {
    left: string;
    top: string;
    width: string;
    height: string;
  };
}

const ROOMS: RoomHighlight[] = [
  {
    id: "living-pavilion",
    number: "01",
    name: "Living & Dining Pavilion",
    area: "1,240 sq ft · Central Axis",
    description:
      "The central gathering space, with a long dining table framed by floor-to-ceiling glass.",
    box: { left: "40.2%", top: "30.3%", width: "19.6%", height: "33.6%" },
  },
  {
    id: "culinary-kitchen",
    number: "02",
    name: "Culinary Kitchen",
    area: "680 sq ft · East Gallery",
    description:
      "Monolithic stone island and integrated scullery overlooking the tranquil garden court.",
    box: { left: "59.8%", top: "30.3%", width: "12.1%", height: "33.6%" },
  },
  {
    id: "primary-suite",
    number: "03",
    name: "Primary Suite",
    area: "890 sq ft · West Wing",
    description:
      "Private ground-floor sanctuary with courtyard glazing, dressing room, and spa bath.",
    box: { left: "13.5%", top: "42.2%", width: "14.4%", height: "26.6%" },
  },
  {
    id: "pool-terrace",
    number: "04",
    name: "Reflecting Pool Terrace",
    area: "1,850 sq ft · South Deck",
    description:
      "Cantilevered travertine sun deck extending directly from the main entertaining axis.",
    box: { left: "28.0%", top: "63.9%", width: "44.0%", height: "28.3%" },
  },
];

/* Files in public/images/transformation/ (match the extensions to your files) */
const IMAGES = {
  exterior: "/images/transformation/exterior.webp",
  overlay: "/images/transformation/floorplan-overlay.webp",
  plan: "/images/transformation/floorplan.webp",
  interior: "/images/transformation/interior.webp",
};

/* The point of the exterior photo the camera pushes into, usually the entrance */
const EXTERIOR_FOCUS = "50% 55%";

/* The room whose outline opens into the interior photo */
const INTERIOR_ROOM = ROOMS[0];

/* Shared layout, so the overlay and the floor plan land on exactly the same pixels.
   The frame must stay free of margins or offsets that differ between the two. */
function PlanStage({
  ratio,
  frameRef,
  children,
  below,
}: {
  ratio: number;
  frameRef: React.Ref<HTMLDivElement>;
  children: ReactNode;
  below?: ReactNode;
}) {
  return (
    <div className="flex h-full w-full flex-col items-center justify-center pt-16 pb-20">
      <div
        ref={frameRef}
        className="relative shrink-0"
        style={{ width: `min(92vw, calc((100vh - 18rem) * ${ratio}))`, aspectRatio: ratio }}
      >
        {children}
      </div>
      <div className="mt-4 h-36 w-full max-w-3xl shrink-0 sm:h-24">{below}</div>
    </div>
  );
}

const STAGES = [
  "01 Exterior",
  "02 Blueprint Overlay",
  "03 Floor Plan",
  "04 Room Tour",
  "05 Interior",
];

export default function HouseToPlanTransformation() {
  const sectionRef = useRef<HTMLElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);

  const exteriorLayerRef = useRef<HTMLDivElement>(null);
  const exteriorCaptionRef = useRef<HTMLDivElement>(null);
  const blueprintOverlayRef = useRef<HTMLDivElement>(null);
  const floorplanLayerRef = useRef<HTMLDivElement>(null);
  const interiorLayerRef = useRef<HTMLDivElement>(null);
  const interiorImageRef = useRef<HTMLDivElement>(null);
  const overlayFrameRef = useRef<HTMLDivElement>(null);
  const planFrameRef = useRef<HTMLDivElement>(null);
  const interiorCaptionRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);

  const roomBoxRefs = useRef<(HTMLDivElement | null)[]>([]);
  const roomCardRefs = useRef<(HTMLDivElement | null)[]>([]);

  const [activeStage, setActiveStage] = useState(0);
  const activeStageRef = useRef(0);

  // Frame shape follows the floor plan file, so room boxes stay accurate
  const [ratio, setRatio] = useState(1376 / 768);
  useEffect(() => {
    ScrollTrigger.refresh();
  }, [ratio]);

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

          /* Clip rectangle matching the chosen room on screen. Uses layout offsets,
             and is recalculated on every refresh or resize. */
          const roomClip = () => {
            const frame = planFrameRef.current!;
            const { left, top, width, height } = INTERIOR_ROOM.box;
            const pct = (v: string) => parseFloat(v) / 100;
            const x = frame.offsetLeft + frame.offsetWidth * pct(left);
            const y = frame.offsetTop + frame.offsetHeight * pct(top);
            const w = frame.offsetWidth * pct(width);
            const h = frame.offsetHeight * pct(height);
            return `inset(${y}px ${pinEl.clientWidth - x - w}px ${pinEl.clientHeight - y - h}px ${x}px)`;
          };

          const tl = gsap.timeline({
            defaults: { ease: "none" },
            scrollTrigger: {
              trigger: pinEl,
              start: "top top",
              end: isMobile ? "+=3200" : "+=5200",
              pin: true,
              scrub: 1,
              anticipatePin: 1,
              invalidateOnRefresh: true,
            },
            onUpdate: () => {
              gsap.set(progressBarRef.current, { scaleX: tl.progress() });
              const t = tl.time();
              const stage = t < 1.2 ? 0 : t < 3 ? 1 : t < 3.6 ? 2 : t < 7.4 ? 3 : 4;
              if (stage !== activeStageRef.current) {
                activeStageRef.current = stage;
                setActiveStage(stage);
              }
            },
          });

        // 1. Push deep inside the house before revealing the blueprint
        tl.to(exteriorCaptionRef.current, { y: -24, autoAlpha: 0, duration: 0.7 }, 0.1)
          .fromTo(
            exteriorLayerRef.current,
            { scale: 1, transformOrigin: EXTERIOR_FOCUS },
            { scale: 2.15, duration: 2.75, ease: "power1.inOut" },
            0
          )

          // 2. Exterior dims while the transparent plan draws itself over the zoomed house
          .to(exteriorLayerRef.current, { opacity: 0.18, duration: 1.1 }, 1.45)
          .fromTo(
            blueprintOverlayRef.current,
            { autoAlpha: 0, clipPath: "inset(50% 50% 50% 50%)" },
            { autoAlpha: 1, clipPath: "inset(0% 0% 0% 0%)", duration: 1.2, ease: "power2.out" },
            1.45
          )
          .fromTo(
            overlayFrameRef.current,
            { scale: 1.22 },
            { scale: 1, duration: 1.35, ease: "power2.out" },
            1.45
          )

          // 3. Paper plan wipes across, line for line over the overlay
          .fromTo(
            floorplanLayerRef.current,
            { autoAlpha: 1, clipPath: "inset(0% 100% 0% 0%)" },
            { clipPath: "inset(0% 0% 0% 0%)", duration: 0.85, ease: "power1.inOut" },
            2.8
          )
          .set([exteriorLayerRef.current, blueprintOverlayRef.current], { autoAlpha: 0 }, 3.65);

        // 4. Rooms, one at a time
        const roomStart = 3.65;
        const roomSpan = 0.75;

        ROOMS.forEach((_, i) => {
          const targets = [roomBoxRefs.current[i], roomCardRefs.current[i]];
          const at = roomStart + i * roomSpan;
          tl.fromTo(
            targets,
            { autoAlpha: 0, y: 12 },
            { autoAlpha: 1, y: 0, duration: 0.22, stagger: 0.04, ease: "power2.out" },
            at
          ).to(targets, { autoAlpha: 0, duration: 0.15 }, at + roomSpan - 0.16);
        });

        // 5. Return to the living space, then open it into the photograph
        const living = ROOMS.indexOf(INTERIOR_ROOM);
        tl.fromTo(
          [roomBoxRefs.current[living], roomCardRefs.current[living]],
          { autoAlpha: 0 },
          { autoAlpha: 1, duration: 0.25, immediateRender: false },
          6.65
        )
          .set(interiorLayerRef.current, { autoAlpha: 1 }, 7.1)
          .fromTo(
            interiorLayerRef.current,
            { clipPath: roomClip },
            {
              clipPath: "inset(0px 0px 0px 0px)",
              duration: 1.4,
              ease: "power2.inOut",
              immediateRender: false,
            },
            7.1
          )
          .fromTo(
            interiorImageRef.current,
            { scale: 1.2 },
            { scale: 1, duration: 1.7, ease: "power1.out" },
            7.1
          )

          // 6. Room name and description over the photograph
          .fromTo(
            Array.from(interiorCaptionRef.current!.children),
            { autoAlpha: 0, y: 26 },
            { autoAlpha: 1, y: 0, duration: 0.5, stagger: 0.15, ease: "power3.out" },
            8.3
          )
          .to({}, { duration: 0.6 });
      });

      // Reduced motion: show the finished interior without pinning
      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set(exteriorCaptionRef.current, { autoAlpha: 0 });
        gsap.set(interiorLayerRef.current, { autoAlpha: 1 });
      });
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      aria-label="House to floor plan transformation"
      className="relative z-30 w-full bg-[#0c1118] text-white select-none"
    >
      {/* Stable pinned 100vh viewport */}
      <div
        ref={pinRef}
        className="relative w-full h-screen overflow-hidden flex items-center justify-center"
      >
        {/* ============================================================
            LAYER 1: FULL-SCREEN HOUSE EXTERIOR
            ============================================================ */}
        <div
          ref={exteriorLayerRef}
          className="absolute inset-0 w-full h-full will-change-transform pointer-events-none z-10"
        >
          <Image
            src={IMAGES.exterior}
            alt="Luxury architectural residence exterior at twilight"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
            quality={92}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/45 via-transparent to-black/65" />
        </div>

        {/* Initial Exterior Intro Overlay */}
        <div
          ref={exteriorCaptionRef}
          className="absolute inset-x-0 bottom-24 px-5 sm:px-12 z-20 pointer-events-none max-w-4xl mx-auto text-center"
        >
          <span className="text-[10px] min-[501px]:text-[11px] uppercase tracking-[0.26em] text-neutral-300 font-medium">
            Architectural Anatomy
          </span>
          <h2 className="mt-2 text-[28px] min-[390px]:text-4xl sm:text-5xl md:text-6xl font-semibold tracking-tight leading-[1.1] text-white">
            From Exterior Form to Spatial Blueprint
          </h2>
          <p className="mt-2.5 text-xs min-[390px]:text-sm sm:text-base text-neutral-200/85 font-light max-w-lg mx-auto">
            Scroll to peel back glass and stone into the architectural plan beneath.
          </p>
        </div>

        {/* ============================================================
            LAYER 2: TRANSPARENT BLUEPRINT OVERLAY (over dimmed exterior)
            ============================================================ */}
        <div
          ref={blueprintOverlayRef}
          className="absolute inset-0 pointer-events-none z-20 invisible opacity-0"
        >
          <PlanStage ratio={ratio} frameRef={overlayFrameRef}>
            <Image src={IMAGES.overlay} alt="" fill sizes="92vw" className="object-contain" />
          </PlanStage>
        </div>

        {/* ============================================================
            LAYER 3: FULL WHITE-PAPER FLOOR PLAN + ALIGNED ROOM HIGHLIGHTS
            ============================================================ */}
        <div
          ref={floorplanLayerRef}
          className="absolute inset-0 bg-white pointer-events-none z-30 invisible opacity-0"
        >
          <PlanStage
            ratio={ratio}
            frameRef={planFrameRef}
            below={
              <div className="relative h-full w-full">
                {ROOMS.map((room, idx) => (
                  <div
                    key={room.id}
                    ref={(el) => {
                      roomCardRefs.current[idx] = el;
                    }}
                    className="absolute inset-x-3 sm:inset-x-4 top-0 flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 sm:gap-6 px-4 py-3 sm:px-5 sm:py-3.5 bg-neutral-50 border border-neutral-200 text-neutral-900 invisible opacity-0"
                  >
                    <div className="shrink-0">
                      <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-neutral-500">
                        Zone {room.number} / 04 · {room.area}
                      </span>
                      <h3 className="text-base sm:text-xl font-semibold tracking-tight">{room.name}</h3>
                    </div>
                    <p className="text-xs sm:text-sm text-neutral-600 font-light leading-relaxed max-w-sm">
                      {room.description}
                    </p>
                  </div>
                ))}
              </div>
            }
          >
            <Image
              src={IMAGES.plan}
              alt="Complete architectural floor plan"
              fill
              sizes="92vw"
              className="object-contain"
              quality={92}
              onLoad={(e) => {
                const img = e.currentTarget;
                if (img.naturalHeight) setRatio(img.naturalWidth / img.naturalHeight);
              }}
            />

            {ROOMS.map((room, idx) => (
              <div
                key={room.id}
                ref={(el) => {
                  roomBoxRefs.current[idx] = el;
                }}
                style={room.box}
                className="absolute invisible opacity-0 bg-amber-500/20 border-2 border-neutral-900"
              >
                <span className="absolute -top-1 -left-1 w-2.5 h-2.5 bg-neutral-900" />
                <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-neutral-900" />
                <span className="absolute -bottom-1 -left-1 w-2.5 h-2.5 bg-neutral-900" />
                <span className="absolute -bottom-1 -right-1 w-2.5 h-2.5 bg-neutral-900" />
                <span className="hidden sm:inline-flex items-center gap-1.5 absolute -top-7 left-0 px-2.5 py-0.5 bg-neutral-900 text-white text-[10px] font-medium uppercase tracking-[0.18em] whitespace-nowrap">
                  <span>{room.number}</span>
                  <span>{room.name}</span>
                </span>
              </div>
            ))}
          </PlanStage>
        </div>

        {/* ============================================================
            LAYER 4: LUXURY INTERIOR PHOTOGRAPH REVEAL
            ============================================================ */}
        <div
          ref={interiorLayerRef}
          className="absolute inset-0 overflow-hidden pointer-events-none z-40 invisible opacity-0"
        >
          {/* The image scales inside, so the clip edge stays exactly on the room */}
          <div ref={interiorImageRef} className="absolute inset-0">
            <Image
              src={IMAGES.interior}
              alt="Living and dining space with floor-to-ceiling glass"
              fill
              sizes="100vw"
              className="object-cover object-center"
              quality={92}
            />
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-black/30" />

          <div
            ref={interiorCaptionRef}
            className="absolute inset-x-0 bottom-24 px-5 sm:px-12 max-w-4xl mx-auto text-center"
          >
            <span className="block text-[10px] min-[501px]:text-[11px] uppercase tracking-[0.26em] text-neutral-300 font-medium">
              Room {INTERIOR_ROOM.number} · {INTERIOR_ROOM.area}
            </span>
            <h3 className="mt-2 text-[28px] min-[390px]:text-4xl sm:text-5xl font-semibold tracking-tight leading-[1.1] text-white">
              {INTERIOR_ROOM.name}
            </h3>
            <p className="mt-2.5 text-xs min-[390px]:text-sm sm:text-base text-neutral-200/90 font-light max-w-xl mx-auto">
              {INTERIOR_ROOM.description}
            </p>
          </div>
        </div>

        {/* ============================================================
            PERSISTENT BOTTOM PROGRESS BAR & STAGE INDICATOR
            ============================================================ */}
        <div className="absolute bottom-0 left-0 right-0 z-50 px-5 sm:px-12 py-4 pointer-events-none">
          <div className="max-w-6xl mx-auto">
            <div className="flex sm:hidden items-center justify-between gap-2 mb-2 text-[10px] uppercase tracking-[0.18em] font-semibold">
              <span
                className={
                  activeStage === 2 || activeStage === 3
                    ? "text-neutral-900"
                    : "text-white"
                }
              >
                {STAGES[activeStage]}
              </span>
              <span
                className={
                  activeStage === 2 || activeStage === 3
                    ? "text-neutral-500 font-mono"
                    : "text-white/65 font-mono"
                }
              >
                0{activeStage + 1} / 05
              </span>
            </div>

            <div className="hidden sm:flex items-center justify-between gap-2 mb-2.5 text-[10px] uppercase tracking-[0.2em] font-medium">
              {STAGES.map((label, idx) => {
                const onPaper = activeStage === 2 || activeStage === 3;
                const isActive = idx === activeStage;
                return (
                  <span
                    key={label}
                    className={`transition-colors duration-300 ${onPaper
                        ? isActive
                          ? "text-neutral-900 font-semibold"
                          : "text-neutral-400"
                        : isActive
                          ? "text-white font-semibold"
                          : "text-white/45"
                      }`}
                  >
                    {label}
                  </span>
                );
              })}
            </div>
            <div
              className={`w-full h-[2px] overflow-hidden transition-colors duration-300 ${activeStage === 2 || activeStage === 3
                ? "bg-neutral-900/15"
                : "bg-white/20"
                }`}
            >
              <div
                ref={progressBarRef}
                style={{ transform: "scaleX(0)" }}
                className={`h-full w-full origin-left transition-colors duration-300 ${activeStage === 2 || activeStage === 3
                  ? "bg-neutral-900"
                  : "bg-white"
                  }`}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}