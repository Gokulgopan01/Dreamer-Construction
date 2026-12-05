"use client";

import { useRef } from "react";
import { Playfair_Display } from "next/font/google";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, SplitText, useGSAP);

const serif = Playfair_Display({ subsets: ["latin"], weight: ["400", "500"] });

export type Stat = {
  label: string;
  value: number | null; // null shows a dash until you add a verified figure
  suffix?: string;
  decimals?: number;
};

// Enter your real figures here
const STATS: Stat[] = [
  { label: "Properties", value: 50, suffix: "+" },
  { label: "Happy Clients", value: 20, suffix: "+" },
  { label: "Years of Experience", value: 10, suffix: "+" },
  { label: "Locations", value: 7, suffix: "+" },
];

const HEADING = "More Than Just Real Estate";
const DESCRIPTION =
  "Dreamer is built around the way you want to live. We listen first, guide you with clarity, and stay beside you from the first viewing to the day you receive your keys.";

const WARM_WHITE = "#f5f1e8";
const CHARCOAL = "#141414";

const format = (n: number, decimals = 0) =>
  n.toLocaleString("en-IN", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });

export default function WhyDreamer({ stats = STATS }: { stats?: Stat[] }) {
  const rootRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const root = rootRef.current!;
        const q = gsap.utils.selector(root);

        // 1. Warm white to deep charcoal while the section enters
        gsap.fromTo(
          root,
          { backgroundColor: WARM_WHITE },
          {
            backgroundColor: CHARCOAL,
            ease: "none",
            scrollTrigger: { trigger: root, start: "top bottom", end: "top 45%", scrub: true },
          }
        );

        // 2. Heading, word by word out of a mask
        gsap.from(q("[data-word]"), {
          yPercent: 115,
          duration: 1,
          stagger: 0.09,
          ease: "power4.out",
          scrollTrigger: { trigger: q("[data-heading]")[0], start: "top 65%", once: true },
        });

        // 3. Description, line by line (re-splits on resize and font load)
        SplitText.create(q("[data-description]"), {
          type: "lines",
          mask: "lines",
          autoSplit: true,
          onSplit: (split) =>
            gsap.from(split.lines, {
              yPercent: 100,
              duration: 0.9,
              stagger: 0.12,
              ease: "power3.out",
              scrollTrigger: { trigger: q("[data-description]")[0], start: "top 75%", once: true },
            }),
        });

        // 4. Statistics: divider draws, content rises, number counts up
        const counters = q("[data-counter]") as HTMLElement[];

        q("[data-stat]").forEach((item: Element, i: number) => {
          const tl = gsap.timeline({
            delay: (i % 2) * 0.12,
            scrollTrigger: { trigger: item, start: "top 85%", once: true },
          });

          tl.from(item.querySelector("[data-line]"), {
            scaleX: 0,
            transformOrigin: "left center",
            duration: 1.1,
            ease: "power3.inOut",
          }).from(
            item.querySelector("[data-content]"),
            { y: 28, opacity: 0, duration: 0.9, ease: "power3.out" },
            0.25
          );

          const counter = item.querySelector<HTMLElement>("[data-counter]");
          if (!counter) return;

          const target = Number(counter.dataset.value);
          const decimals = Number(counter.dataset.decimals);
          const state = { n: 0 };
          counter.textContent = format(0, decimals);

          tl.to(
            state,
            {
              n: target,
              duration: 1.8,
              ease: "power2.out",
              onUpdate: () => {
                counter.textContent = format(state.n, decimals);
              },
            },
            0.25
          );
        });

        // Restore the real figures if motion is switched off
        return () =>
          counters.forEach((c) => {
            c.textContent = format(Number(c.dataset.value), Number(c.dataset.decimals));
          });
      });
    },
    { scope: rootRef, dependencies: [stats], revertOnUpdate: true }
  );

  return (
    <section
      ref={rootRef}
      aria-labelledby="why-dreamer-heading"
      className="relative w-full overflow-hidden bg-[#141414] px-5 min-[501px]:px-[7vw] py-20 min-[501px]:py-28 text-[#f5f1e8] md:py-40 lg:py-48"
    >
      <div className="mx-auto max-w-[1400px]">
        <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#c9a45c]">
          Why Choose Dreamer
        </p>

        <div className="mt-6 min-[501px]:mt-8 grid gap-7 min-[501px]:gap-10 lg:grid-cols-12 lg:items-end lg:gap-16">
          <h2
            id="why-dreamer-heading"
            data-heading
            aria-label={HEADING}
            className={`${serif.className} text-[34px] min-[390px]:text-[42px] leading-[1.08] sm:text-6xl lg:col-span-7 xl:text-8xl`}
          >
            {HEADING.split(" ").map((word, i) => (
              <span key={i} aria-hidden>
                <span className="inline-block overflow-hidden pb-[0.12em] -mb-[0.12em] align-bottom">
                  <span data-word className="inline-block">
                    {word}
                  </span>
                </span>{" "}
              </span>
            ))}
          </h2>

          <p
            data-description
            className="max-w-md text-sm min-[390px]:text-base leading-7 min-[501px]:leading-8 text-[#f5f1e8]/65 md:text-lg md:leading-9 lg:col-span-5 lg:justify-self-end"
          >
            {DESCRIPTION}
          </p>
        </div>

        <dl className="mt-16 min-[501px]:mt-24 grid grid-cols-2 gap-x-6 gap-y-10 min-[501px]:gap-x-10 min-[501px]:gap-y-14 md:mt-32 lg:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} data-stat>
              <div data-line className="h-px w-full bg-[#c9a45c]/50" />
              <div data-content className="flex flex-col-reverse pt-5 min-[501px]:pt-8">
                <dt className="mt-3 min-[501px]:mt-4 text-[10px] min-[390px]:text-[11px] sm:text-xs font-medium uppercase tracking-[0.18em] sm:tracking-[0.25em] text-[#f5f1e8]/60">
                  {s.label}
                </dt>
                <dd className={`${serif.className} text-4xl min-[390px]:text-5xl sm:text-6xl tabular-nums text-[#c9a45c] xl:text-7xl`}>
                  {s.value === null ? (
                    <span aria-label="Figure to be added">—</span>
                  ) : (
                    <>
                      <span data-counter data-value={s.value} data-decimals={s.decimals ?? 0}>
                        {format(s.value, s.decimals)}
                      </span>
                      {s.suffix}
                    </>
                  )}
                </dd>
              </div>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}