"use client";

import { useRef } from "react";
import Image from "next/image";
import { Playfair_Display } from "next/font/google";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const serif = Playfair_Display({ subsets: ["latin"], weight: ["400", "500"] });

const STEPS = [
  {
    title: "Discover",
    description:
      "Tell us how you want to live. We shortlist homes that match your location, budget and lifestyle, so you only spend time on places worth seeing.",
    image: "/images/how-it-works/step-1.webp",
    alt: "Modern home exterior",
  },
  {
    title: "Connect",
    description:
      "Meet an advisor who knows the neighbourhood. Arrange private viewings, compare your options and get clear answers before you decide.",
    image: "/images/how-it-works/step-2.webp",
    alt: "Bright living space prepared for a viewing",
  },
  {
    title: "Move In",
    description:
      "We guide you through the offer, paperwork and handover, until the keys are in your hand and the door is yours to open.",
    image: "/images/how-it-works/step-3.webp",
    alt: "Home lit warmly in the evening",
  },
];

const pad = (n: number) => String(n).padStart(2, "0");

/* Everything stacked in the same grid cell; steps 2 & 3 start hidden before hydration */
const STACKED =
  "[grid-area:1/1] [&:not(:first-child)]:opacity-0 [&:not(:first-child)]:pointer-events-none";

export default function HowItWorks() {
  const rootRef = useRef<HTMLElement>(null);
  const pinWrapRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      // Identical GSAP-pinned storytelling animation across mobile (<= 500px+) and desktop
      mm.add(
        {
          isDesktop: "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
          isMobile: "(max-width: 1023px) and (prefers-reduced-motion: no-preference)",
        },
        (context) => {
          const { isMobile } = context.conditions as {
            isDesktop: boolean;
            isMobile: boolean;
          };

          const root = rootRef.current;
          const pinWrap = pinWrapRef.current;
          if (!root || !pinWrap) return;

          const q = gsap.utils.selector(pinWrap);
          const numbers = q("[data-number]");
          const texts = q("[data-text]");
          const images = q("[data-image]");
          const items = q("[data-item]");
          const bar = q("[data-bar]");
          const stage = q("[data-stage]");
          let active = 0;

          const itemOpacity = (i: number) =>
            i === active ? 1 : i < active ? 0.35 : 0.55;

          gsap.set([...numbers.slice(1), ...texts.slice(1), ...images.slice(1)], {
            autoAlpha: 0,
          });
          gsap.set([numbers[0], texts[0], images[0]], { autoAlpha: 1 });
          gsap.set(bar, { scaleX: 0, transformOrigin: "left center" });
          items.forEach((el: Element, i: number) =>
            gsap.set(el, { opacity: itemOpacity(i) })
          );

          const show = (next: number) => {
            if (next === active) return;
            const direction = next > active ? 1 : -1;
            active = next;

            STEPS.forEach((_, i) => {
              const on = i === next;

              gsap.to(images[i], {
                autoAlpha: on ? 1 : 0,
                duration: 0.75,
                ease: "power2.inOut",
                overwrite: "auto",
              });

              if (on) {
                gsap.fromTo(
                  images[i],
                  { scale: 1.08 },
                  { scale: 1, duration: 1.2, ease: "power3.out", overwrite: "auto" }
                );
                gsap.fromTo(
                  numbers[i],
                  { yPercent: 100 * direction, autoAlpha: 0 },
                  {
                    yPercent: 0,
                    autoAlpha: 1,
                    duration: 0.65,
                    ease: "power3.out",
                    overwrite: true,
                  }
                );
                gsap.fromTo(
                  texts[i],
                  { y: 22 * direction, autoAlpha: 0 },
                  {
                    y: 0,
                    autoAlpha: 1,
                    duration: 0.65,
                    delay: 0.1,
                    ease: "power3.out",
                    overwrite: true,
                  }
                );
              } else {
                gsap.to([numbers[i], texts[i]], {
                  autoAlpha: 0,
                  duration: 0.2,
                  overwrite: true,
                });
              }

              gsap.to(items[i], {
                opacity: itemOpacity(i),
                duration: 0.35,
                overwrite: true,
              });
            });
          };

          const update = (self: ScrollTrigger) => {
            gsap.set(bar, { scaleX: self.progress });
            const next = Math.min(
              STEPS.length - 1,
              Math.floor(self.progress * STEPS.length)
            );
            show(next);
          };

          ScrollTrigger.create({
            trigger: pinWrap,
            start: "top top",
            end: isMobile ? "+=1800" : "+=2400",
            pin: true,
            scrub: 0.5,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onUpdate: update,
            onRefresh: update,
          });

          // Subtle exit soften as the user scrolls past HowItWorks into FinalCTA
          gsap.to(stage, {
            y: -40,
            opacity: 0.35,
            ease: "none",
            scrollTrigger: {
              trigger: root,
              start: "bottom 95%",
              end: "bottom 30%",
              scrub: true,
            },
          });
        }
      );
    },
    { scope: rootRef }
  );

  return (
    <section
      ref={rootRef}
      aria-label="How it works"
      className="relative z-30 w-full bg-[#ebeae7] text-neutral-900"
    >
      {/* PINNED STORYTELLING STAGE (Mobile <= 500px + Tablet + Desktop) */}
      <div className="relative motion-reduce:hidden">
        <div ref={pinWrapRef} className="relative h-screen w-full overflow-hidden">
          <div
            data-stage
            className="grid h-full grid-cols-1 grid-rows-[auto_minmax(0,1fr)_auto_auto] gap-3.5 px-5 pb-5 pt-16 sm:gap-5 sm:px-[5vw] sm:pb-8 sm:pt-20 lg:grid-cols-12 lg:grid-rows-[auto_1fr_auto] lg:gap-x-12 lg:gap-y-6 lg:pb-10 lg:pt-24"
          >
            {/* 1. SECTION HEADING */}
            <h2
              className={`${serif.className} text-[30px] leading-[1.06] min-[390px]:text-4xl lg:col-span-5 lg:col-start-1 lg:row-start-1 lg:text-5xl xl:text-7xl`}
            >
              How It <br className="hidden lg:inline" />
              Works
            </h2>

            {/* 2. STEP IMAGE (Middle on <= 500px mobile, Full-height Right Column on desktop) */}
            <div className="relative grid min-h-0 w-full grid-rows-1 overflow-hidden rounded-xl bg-stone-300 lg:col-span-7 lg:col-start-6 lg:row-span-3 lg:row-start-1 lg:rounded-2xl">
              {STEPS.map((s, idx) => (
                <div
                  key={s.title}
                  data-image
                  className={`relative h-full w-full ${STACKED}`}
                >
                  <Image
                    src={s.image}
                    alt={s.alt}
                    fill
                    priority={idx === 0}
                    sizes="(max-width: 1023px) 95vw, 60vw"
                    className="object-cover"
                  />
                </div>
              ))}
            </div>

            {/* 3. ACTIVE STEP NUMBER + TITLE + DESCRIPTION */}
            <div className="lg:col-span-5 lg:col-start-1 lg:row-start-2 lg:self-center">
              <div className="flex items-baseline gap-4 lg:block">
                <div
                  className={`${serif.className} grid shrink-0 overflow-hidden text-4xl leading-none text-neutral-400 min-[390px]:text-5xl lg:text-7xl xl:text-8xl`}
                >
                  {STEPS.map((s, i) => (
                    <span key={s.title} data-number className={STACKED}>
                      {pad(i + 1)}
                    </span>
                  ))}
                </div>
                <div className="grid min-w-0 flex-1 lg:mt-5">
                  {STEPS.map((s) => (
                    <div key={s.title} data-text className={STACKED}>
                      <h3
                        className={`${serif.className} text-2xl min-[390px]:text-[26px] lg:text-3xl xl:text-4xl`}
                      >
                        {s.title}
                      </h3>
                      <p className="mt-1.5 max-w-md text-xs leading-relaxed text-neutral-600 min-[390px]:text-sm lg:mt-3 lg:text-base lg:leading-7">
                        {s.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* 4. PROGRESS BAR & STEP TRACKER */}
            <div className="lg:col-span-5 lg:col-start-1 lg:row-start-3 lg:self-end">
              <div className="h-px w-full bg-neutral-900/15">
                <div
                  data-bar
                  className="h-px w-full bg-neutral-900"
                  style={{ transform: "scaleX(0)" }}
                />
              </div>
              <ol className="mt-3 grid grid-cols-3 gap-2 sm:mt-4 sm:gap-4">
                {STEPS.map((s, i) => (
                  <li
                    key={s.title}
                    data-item
                    className="text-[10px] font-semibold uppercase tracking-[0.14em] min-[390px]:tracking-[0.18em] sm:text-xs sm:tracking-[0.2em]"
                  >
                    <span className="mr-1.5 text-neutral-500 sm:mr-3">
                      {pad(i + 1)}
                    </span>
                    {s.title}
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </div>

      {/* REDUCED MOTION FALLBACK: unpinned vertical list */}
      <div className="hidden px-6 py-24 sm:px-[7vw] motion-reduce:block">
        <h2 className={`${serif.className} text-5xl sm:text-6xl`}>How It Works</h2>
        <ol className="mt-14 space-y-16">
          {STEPS.map((s, i) => (
            <li
              key={s.title}
              className="border-t border-neutral-900/15 pt-8"
            >
              <div className="flex items-baseline gap-5">
                <span className={`${serif.className} text-5xl text-neutral-400`}>
                  {pad(i + 1)}
                </span>
                <h3 className={`${serif.className} text-3xl`}>{s.title}</h3>
              </div>
              <p className="mt-4 max-w-xl text-base leading-7 text-neutral-600">
                {s.description}
              </p>
              <div className="relative mt-7 aspect-[4/3] max-w-3xl overflow-hidden rounded-2xl bg-stone-300">
                <Image
                  src={s.image}
                  alt={s.alt}
                  fill
                  sizes="(min-width: 768px) 768px, 90vw"
                  className="object-cover"
                />
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
