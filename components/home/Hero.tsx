"use client";

import { useRef, useState, type CSSProperties } from "react";
import Image from "next/image";
import Button from "@/components/ui/Button";
import { ChevronLeft, ChevronRight } from "lucide-react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import type { Swiper as SwiperType } from "swiper";
import { Autoplay, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";

gsap.registerPlugin(useGSAP);

const heroSlides = [
  {
    name: "Manaslu Circuit",
    region: "Manaslu Region",
    duration: "Approximately 14 days",
    location: "Manaslu, Nepal",
    src: "/mingmar%20images/manaslu.jpeg",
    alt: "A turquoise lake surrounded by the Manaslu mountains",
    href: "/trekking#manaslu-circuit",
  },
  {
    name: "Langtang Valley",
    region: "Langtang Region",
    duration: "Approximately 6–7 days",
    location: "Langtang, Nepal",
    src: "/mingmar%20images/lantang.jpeg",
    alt: "A traveler facing snow-covered Himalayan peaks in Langtang",
    href: "/trekking#langtang-valley",
  },
  {
    name: "Annapurna Base Camp",
    region: "Annapurna Region",
    duration: "Approximately 14 days",
    location: "Annapurna, Nepal",
    src: "/mingmar%20images/annapurna.jpg.jpeg",
    alt: "Snow-covered Annapurna peaks above a mountain valley",
    href: "/trekking#annapurna-base-camp",
  },
  {
    name: "Everest Base Camp",
    region: "Khumbu",
    duration: "Approximately 14 days",
    location: "Sagarmatha, Nepal",
    src: "/mingmar%20images/ebc-view.jpeg",
    alt: "Tents and glacier beneath the mountains at Everest Base Camp",
    href: "/trekking#everest-base-camp",
  },
];

const paginationVars = {
  "--swiper-pagination-color": "var(--primary)",
  "--swiper-pagination-bullet-inactive-color": "#FFFFFF",
  "--swiper-pagination-bullet-inactive-opacity": "0.5",
} as CSSProperties;

const arrowClass =
  "absolute top-1/2 z-20 flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-black/40 text-white transition-colors hover:bg-primary hover:text-[#1C1C1C]";

const pad = (n: number) => String(n).padStart(2, "0");

export default function Hero() {
  const swiperRef = useRef<SwiperType | null>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const slide = heroSlides[activeIndex];

  // Text reveal on every slide change
  useGSAP(
    () => {
      gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
        gsap
          .timeline({ defaults: { ease: "power3.out" } })
          .from(".hero-tag", { autoAlpha: 0, y: 16, duration: 0.6, stagger: 0.08 })
          .from(
            ".hero-word",
            { yPercent: 110, duration: 0.9, ease: "power4.out", stagger: 0.08 },
            0.1,
          )
          .from(".hero-sub", { autoAlpha: 0, y: 12, duration: 0.6 }, 0.5)
          .from(".hero-cta", { y: 12, duration: 0.6 }, 0.6);
      });
    },
    { dependencies: [activeIndex], scope: sectionRef, revertOnUpdate: true },
  );

  // Slow zoom-in on the active photo + counter roll (no revert, so nothing snaps back)
  useGSAP(
    () => {
      gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          ".swiper-slide-active .hero-img",
          { scale: 1 },
          { scale: 1.08, duration: 7, ease: "none" },
        );
      });

      gsap.to(".counter-col", {
        yPercent: -(100 / heroSlides.length) * activeIndex,
        duration: 0.8,
        ease: "power3.inOut",
      });
    },
    { dependencies: [activeIndex], scope: sectionRef },
  );

  return (
    <section
      className="relative isolate flex h-dvh items-end overflow-hidden bg-[#1C1C1C] text-white"
      ref={sectionRef}
    >
      <div className="absolute inset-0">
        <Swiper
          autoplay={{ delay: 5000, disableOnInteraction: false }}
          className="h-full w-full"
          grabCursor
          loop
          modules={[Autoplay, Pagination]}
          onAutoplayTimeLeft={(_, __, progress) => {
            if (progressRef.current) {
              progressRef.current.style.transform = `scaleX(${1 - progress})`;
            }
          }}
          onSlideChange={(swiper) => setActiveIndex(swiper.realIndex)}
          onSwiper={(swiper) => {
            swiperRef.current = swiper;
          }}
          pagination={{ clickable: true }}
          speed={900}
          style={paginationVars}
        >
          {heroSlides.map((s, index) => (
            <SwiperSlide className="relative h-full w-full" key={s.src}>
              <Image
                alt={s.alt}
                className="hero-img object-cover object-center"
                fill
                priority={index === 0}
                sizes="100vw"
                src={s.src}
              />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-b from-[#1C1C1C]/55 via-[#1C1C1C]/25 to-[#1C1C1C]/75"
      />

      <button
        aria-label="Previous slide"
        className={`${arrowClass} left-4 sm:left-6`}
        onClick={() => swiperRef.current?.slidePrev()}
        type="button"
      >
        <ChevronLeft aria-hidden="true" size={20} />
      </button>
      <button
        aria-label="Next slide"
        className={`${arrowClass} right-4 sm:right-6`}
        onClick={() => swiperRef.current?.slideNext()}
        type="button"
      >
        <ChevronRight aria-hidden="true" size={20} />
      </button>

      <div className="pointer-events-none relative z-20 mx-auto flex w-full max-w-[1460px] justify-center px-5 pb-28 text-center sm:px-8 lg:px-16 lg:pb-32">
        <div className="flex max-w-5xl flex-col items-center">
          <div className="mb-5 flex flex-wrap justify-center gap-3">
            <span className="hero-tag bg-primary px-4 rounded-[50px] py-2 text-xs font-semibold uppercase tracking-wide text-[#1C1C1C]">
              {slide.region}
            </span>
            <span className="hero-tag border border-white/35 rounded-[50px] bg-[#1C1C1C]/35 px-4 py-2 text-xs font-semibold uppercase tracking-wide">
              {slide.duration}
            </span>
          </div>

          <h1
            aria-live="polite"
            className="text-5xl font-bold leading-tight sm:text-6xl lg:text-8xl"
          >
            {slide.name.split(" ").map((word, i) => (
              <span
                className="inline-block overflow-hidden pr-[0.25em] align-bottom"
                key={`${activeIndex}-${i}`}
              >
                <span className="hero-word inline-block">{word}</span>
              </span>
            ))}
          </h1>

          <p className="hero-sub mt-3 text-lg text-white/80 sm:text-xl">
            {slide.location}
          </p>
          <Button
            className="hero-cta pointer-events-auto mt-8 px-8 py-4 text-base"
            href={slide.href}
          >
            Explore trek
          </Button>
        </div>
      </div>

      {/* Rolling slide counter */}
      {/* <div
        aria-hidden="true"
        className="absolute bottom-8 left-5 z-20 flex items-end gap-3 sm:left-8 lg:bottom-10 lg:left-16"
      >
        <div className="h-[1em] overflow-hidden text-5xl font-bold leading-none lg:text-7xl">
          <div className="counter-col">
            {heroSlides.map((_, i) => (
              <div className="h-[1em] leading-none" key={i}>
                {pad(i + 1)}
              </div>
            ))}
          </div>
        </div>
        <span className="pb-1 text-sm text-white/60">
          / {pad(heroSlides.length)}
        </span>
      </div> */}

      {/* Autoplay progress */}
      {/* <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 z-20 h-0.5 bg-white/20"
      >
        <div
          className="h-full origin-left bg-primary"
          ref={progressRef}
          style={{ transform: "scaleX(0)" }}
        />
      </div> */}
    </section>
  );
}