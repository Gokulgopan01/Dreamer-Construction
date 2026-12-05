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

const DESKTOP = "(min-width: 1024px) and (prefers-reduced-motion: no-preference)";
const MOBILE = "(max-width: 1023px) and (prefers-reduced-motion: no-preference)";

const pad = (n: number) => String(n).padStart(2, "0");

/* Everything stacked in the same grid cell; steps 2 & 3 start hidden before hydration */
const STACKED = "[grid-area:1/1] [&:not(:first-child)]:opacity-0 [&:not(:first-child)]:pointer-events-none";

export default function HowItWorks() {
  const rootRef = useRef<HTMLElement>(null);
  const pinWrapRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(DESKTOP, () => {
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

        const itemOpacity = (i: number) => (i === active ? 1 : i < active ? 0.35 : 0.55);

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

        // GSAP ScrollTrigger pinning keeps the 100vh stage locked cleanly on screen
        ScrollTrigger.create({
          trigger: pinWrap,
          start: "top top",
          end: "+=2400",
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
      });

      mm.add(MOBILE, () => {
        gsap.utils.selector(rootRef)("[data-card]").forEach((card: Element) => {
          gsap.from(card, {
            y: 32,
            opacity: 0,
            duration: 0.9,
            ease: "power3.out",
            scrollTrigger: { trigger: card, start: "top 85%", once: true },
          });
        });
      });
    },
    { scope: rootRef }
  );

  return (
    <section
      ref={rootRef}
      aria-label="How it works"
      className="relative z-30 w-full bg-[#ebeae7] text-neutral-900"
    >
      {/* DESKTOP: GSAP-pinned storytelling stage */}
      <div className="relative hidden lg:motion-safe:block">
        <div ref={pinWrapRef} className="relative h-screen w-full overflow-hidden">
          <div
            data-stage
            className="grid h-full grid-cols-12 gap-12 px-[5vw] pb-10 pt-24"
          >
            <div className="col-span-5 flex min-h-0 flex-col justify-between gap-6">
              <h2 className={`${serif.className} text-5xl leading-[1.05] xl:text-7xl`}>
                How It
                <br />
                Works
              </h2>

              <div>
                <div
                  className={`${serif.className} grid overflow-hidden text-7xl leading-none text-neutral-400 xl:text-8xl`}
                >
                  {STEPS.map((s, i) => (
                    <span key={s.title} data-number className={STACKED}>
                      {pad(i + 1)}
                    </span>
                  ))}
                </div>
                <div className="mt-5 grid">
                  {STEPS.map((s) => (
                    <div key={s.title} data-text className={STACKED}>
                      <h3 className={`${serif.className} text-3xl xl:text-4xl`}>
                        {s.title}
                      </h3>
                      <p className="mt-3 max-w-md text-base leading-7 text-neutral-600">
                        {s.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <div className="h-px w-full bg-neutral-900/15">
                  <div
                    data-bar
                    className="h-px w-full bg-neutral-900"
                    style={{ transform: "scaleX(0)" }}
                  />
                </div>
                <ol className="mt-4 grid grid-cols-3 gap-4">
                  {STEPS.map((s, i) => (
                    <li
                      key={s.title}
                      data-item
                      className="text-xs font-semibold uppercase tracking-[0.2em]"
                    >
                      <span className="mr-3 text-neutral-500">{pad(i + 1)}</span>
                      {s.title}
                    </li>
                  ))}
                </ol>
              </div>
            </div>

            <div className="relative col-span-7 grid min-h-0 grid-rows-1 overflow-hidden rounded-2xl bg-stone-300">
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
                    sizes="60vw"
                    className="object-cover"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* MOBILE, TABLET AND REDUCED MOTION: natural scrolling */}
      <div className="px-6 py-24 sm:px-[7vw] lg:motion-safe:hidden">
        <h2 className={`${serif.className} text-5xl sm:text-6xl`}>How It Works</h2>
        <ol className="mt-14 space-y-16">
          {STEPS.map((s, i) => (
            <li
              key={s.title}
              data-card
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
