"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

interface PropertyItem {
  id: string;
  number: string;
  title: string;
  location: string;
  price: string;
  specs: string;
  description: string;
  image: string;
}

const PROPERTIES: PropertyItem[] = [
  {
    id: "crestline-residence",
    number: "01",
    title: "The Crestline Residence",
    location: "Beverly Hills, California",
    price: "$18,500,000",
    specs: "6 Beds · 8 Baths · 9,400 Sq Ft",
    description:
      "Glass, stacked stone, and warm timber volumes mirrored across a zero-edge twilight pool.",
    image: "/images/feature/Feature_1.jpg",
  },
  {
    id: "villa-solis",
    number: "02",
    title: "Villa Solis",
    location: "Ibiza, Balearic Islands",
    price: "$14,200,000",
    specs: "5 Beds · 6 Baths · 7,150 Sq Ft",
    description:
      "Monolithic white courtyard architecture framing serene water reflections and indoor-outdoor living.",
    image: "/images/feature/Features_1.jpg",
  },
  {
    id: "pavilion-horizon",
    number: "03",
    title: "Pavilion Horizon",
    location: "Mallorca, Spain",
    price: "$12,900,000",
    specs: "5 Beds · 7 Baths · 6,800 Sq Ft",
    description:
      "Cantilevered limestone pavilion overlooking Mediterranean palms and sunset waters.",
    image: "/images/feature/Feature_3.jpg",
  },
];

const totalCountLabel = String(PROPERTIES.length).padStart(2, "0");

export default function FeaturedProperties() {
  const sectionRef = useRef<HTMLElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);

  const cardRefs = useRef<(HTMLElement | null)[]>([]);
  const imageRefs = useRef<(HTMLDivElement | null)[]>([]);

  const [activeIndex, setActiveIndex] = useState(0);
  const activeIndexRef = useRef(0);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      // Identical pinned horizontal scroll gallery on both mobile (<= 500px+) and desktop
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

          const pin = pinRef.current;
          const track = trackRef.current;
          if (!pin || !track) return;

          const getScrollDistance = () =>
            Math.max(0, track.scrollWidth - pin.clientWidth);

          const horizontalTween = gsap.to(track, {
            x: () => -getScrollDistance(),
            ease: "none",
            scrollTrigger: {
              trigger: pin,
              start: "top top",
              end: () =>
                `+=${Math.max(isMobile ? 1600 : 1400, getScrollDistance() * (isMobile ? 1.8 : 1.35))}`,
              pin: true,
              scrub: 1,
              invalidateOnRefresh: true,
              anticipatePin: 1,
              onUpdate: (self) => {
                if (progressBarRef.current) {
                  gsap.set(progressBarRef.current, { scaleX: self.progress });
                }
                const nextIndex = Math.min(
                  PROPERTIES.length - 1,
                  Math.round(self.progress * (PROPERTIES.length - 1))
                );
                if (nextIndex !== activeIndexRef.current) {
                  activeIndexRef.current = nextIndex;
                  setActiveIndex(nextIndex);
                }
              },
            },
          });

          cardRefs.current.forEach((card, index) => {
            const imgWrap = imageRefs.current[index];
            if (!card || !imgWrap) return;

            const revealEls = card.querySelectorAll<HTMLElement>("[data-reveal]");

            if (index === 0) {
              gsap.fromTo(
                imgWrap,
                { scale: 1.12 },
                {
                  scale: 1.0,
                  ease: "none",
                  scrollTrigger: {
                    trigger: pin,
                    start: "top 85%",
                    end: "top 10%",
                    scrub: true,
                  },
                }
              );

              gsap.fromTo(
                revealEls,
                { y: 22, opacity: 0 },
                {
                  y: 0,
                  opacity: 1,
                  stagger: 0.08,
                  ease: "power2.out",
                  scrollTrigger: {
                    trigger: pin,
                    start: "top 75%",
                    end: "top 15%",
                    scrub: true,
                  },
                }
              );
            } else {
              gsap.fromTo(
                imgWrap,
                { scale: 1.12 },
                {
                  scale: 1.0,
                  ease: "none",
                  scrollTrigger: {
                    trigger: card,
                    containerAnimation: horizontalTween,
                    start: "left 92%",
                    end: "left 10%",
                    scrub: true,
                  },
                }
              );

              gsap.fromTo(
                revealEls,
                { y: 22, opacity: 0 },
                {
                  y: 0,
                  opacity: 1,
                  stagger: 0.1,
                  ease: "power2.out",
                  scrollTrigger: {
                    trigger: card,
                    containerAnimation: horizontalTween,
                    start: "left 75%",
                    end: "left 16%",
                    scrub: true,
                  },
                }
              );
            }
          });
        }
      );
    },
    { scope: sectionRef }
  );

  const activeCountLabel = String(activeIndex + 1).padStart(2, "0");

  return (
    <section
      id="properties"
      ref={sectionRef}
      className="relative z-30 w-full bg-[#F5F3EF] text-neutral-900 select-none"
    >
      {/* Inner pinned container for horizontal scroll on mobile and desktop */}
      <div
        ref={pinRef}
        className="relative w-full motion-safe:h-screen motion-safe:overflow-hidden flex flex-col justify-between pt-16 pb-6 sm:pt-12 sm:pb-8 md:py-9"
      >
        {/* Editorial Section Header + Dynamic Counter (shown on both mobile and desktop) */}
        <header className="shrink-0 w-full px-[5vw] md:px-[7.5vw] pb-3.5 md:pb-4 flex items-end justify-between gap-4 border-b border-neutral-300/80">
          <div>
            <span className="text-[10px] sm:text-[11px] font-medium uppercase tracking-[0.24em] text-neutral-500">
              Curated Portfolio
            </span>
            <h2 className="mt-1 text-2xl min-[390px]:text-[28px] sm:text-4xl md:text-[42px] font-semibold tracking-tight text-neutral-900 leading-none">
              Featured Properties
            </h2>
          </div>

          <div className="flex flex-col items-end gap-1.5 sm:gap-2 shrink-0">
            <div className="flex items-baseline font-light tracking-tight">
              <span className="text-2xl sm:text-3xl lg:text-4xl tabular-nums text-neutral-900">
                {activeCountLabel}
              </span>
              <span className="mx-1.5 sm:mx-2 text-xs sm:text-sm text-neutral-400">
                /
              </span>
              <span className="text-xs sm:text-sm tabular-nums text-neutral-500">
                {totalCountLabel}
              </span>
            </div>
            <div className="w-20 sm:w-28 md:w-36 h-[1.5px] bg-neutral-300 relative overflow-hidden">
              <div
                ref={progressBarRef}
                className="absolute inset-y-0 left-0 w-full bg-neutral-900 origin-left scale-x-0"
              />
            </div>
          </div>
        </header>

        {/* Horizontal Track across Mobile (<= 500px) and Desktop */}
        <div className="flex-1 min-h-0 w-full flex items-center motion-safe:overflow-hidden motion-reduce:overflow-x-auto">
          <div
            ref={trackRef}
            className="motion-reduce:w-full motion-reduce:flex-col w-max h-full flex flex-row flex-nowrap items-center gap-5 sm:gap-8 md:gap-10 lg:gap-14 px-[5vw] md:px-[7.5vw] pt-4 md:pt-5 pb-1 md:pb-2"
          >
            {PROPERTIES.map((property, index) => (
              <article
                key={property.id}
                ref={(el) => {
                  cardRefs.current[index] = el;
                }}
                className="w-[90vw] md:w-[85vw] h-full shrink-0 flex flex-col justify-between"
              >
                {/* Architectural Photography Frame */}
                <div className="relative w-full flex-1 min-h-0 overflow-hidden bg-neutral-200">
                  <div
                    ref={(el) => {
                      imageRefs.current[index] = el;
                    }}
                    className="absolute inset-0 w-full h-full will-change-transform"
                  >
                    <Image
                      src={property.image}
                      alt={`${property.title} in ${property.location}`}
                      fill
                      priority={index === 0}
                      sizes="(max-width: 767px) 90vw, 85vw"
                      className="object-cover object-center"
                    />
                  </div>
                </div>

                {/* Staggered Editorial Details Footer */}
                <div className="shrink-0 pt-3.5 sm:pt-5 md:pt-6 pb-1 flex flex-col md:flex-row md:items-end justify-between gap-2.5 sm:gap-4">
                  <div className="space-y-1 sm:space-y-1.5 max-w-2xl">
                    <div
                      data-reveal
                      className="flex flex-wrap items-center gap-x-2.5 gap-y-0.5 text-[10px] min-[390px]:text-[11px] sm:text-xs uppercase tracking-[0.18em] text-neutral-500 font-medium"
                    >
                      <span>{property.location}</span>
                      <span className="text-neutral-300">·</span>
                      <span className="normal-case tracking-wide text-neutral-500">
                        {property.specs}
                      </span>
                    </div>

                    <h3
                      data-reveal
                      className="text-xl min-[390px]:text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-tight text-neutral-900"
                    >
                      {property.title}
                    </h3>

                    <p
                      data-reveal
                      className="text-sm text-neutral-600 font-light leading-relaxed hidden lg:block"
                    >
                      {property.description}
                    </p>
                  </div>

                  <div className="flex md:flex-col items-baseline md:items-end justify-between gap-3 md:gap-2">
                    <p
                      data-reveal
                      className="text-lg min-[390px]:text-xl sm:text-2xl lg:text-[26px] font-medium tracking-tight text-neutral-900 tabular-nums"
                    >
                      {property.price}
                    </p>

                    <a
                      data-reveal
                      href="#explore"
                      className="group inline-flex items-center gap-2 text-[11px] sm:text-xs uppercase tracking-[0.2em] font-semibold text-neutral-900 hover:text-neutral-600 transition-colors"
                    >
                      <span className="relative after:content-[''] after:absolute after:left-0 after:-bottom-1 after:w-full after:h-[1px] after:bg-neutral-900 after:origin-left after:transition-transform after:duration-300 group-hover:after:scale-x-75">
                        View Property
                      </span>
                      <svg
                        className="w-3.5 h-3.5 sm:w-4 sm:h-4 transition-transform duration-300 group-hover:translate-x-1.5"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={1.6}
                          d="M17 8l4 4m0 0l-4 4m4-4H3"
                        />
                      </svg>
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
