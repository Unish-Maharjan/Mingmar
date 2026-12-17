"use client";

import { useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const bodyClass =
  "font-sans text-base leading-8 text-[#17212B]/80 sm:text-lg [&_a]:text-primary [&_a]:underline [&_li]:mt-2 [&_ol]:list-decimal [&_ol]:pl-6 [&_p+p]:mt-4 [&_strong]:text-[#17212B] [&_ul]:mt-4 [&_ul]:list-disc [&_ul]:pl-6";

export default function OurVision() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      const img = sectionRef.current?.querySelector(".vision-parallax-img");
      const container = sectionRef.current?.querySelector(".vision-parallax");
      if (!img || !container) return;

      gsap.fromTo(
        img,
        { yPercent: -30 },
        {
          yPercent: 30,
          ease: "none",
          scrollTrigger: {
            trigger: container,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        },
      );
    },
    { scope: sectionRef },
  );

  return (
    <section
      aria-labelledby="our-vision-heading"
      className="w-full bg-[#FFF8E6] pt-16 sm:pt-28"
      ref={sectionRef}
    >
      <div className="grid md:grid-cols-2">
        <div className="w-full md:order-2">
          <div className="vision-parallax relative h-[70vh] w-full overflow-hidden bg-slate-200">
            <Image
              alt="Traditional Nepalese stone mountain village along a misty stone-paved trail"
              className="vision-parallax-img scale-120 object-cover"
              fill
              sizes="(min-width: 768px) 50vw, 100vw"
              src="/images/trekking-hero.jpg"
            />
          </div>
        </div>

        <div className="flex w-full flex-col justify-center px-6 py-12 text-left sm:px-10 md:h-[70vh] lg:px-16">
          <h2
            className="font-mono text-5xl font-bold uppercase tracking-tight text-black sm:text-5xl"
            id="our-vision-heading"
          >
            Our Vision
          </h2>
          <p className={`mt-6 text-2xl! ${bodyClass}`}>
            To become a trusted name in Nepal&apos;s adventure tourism,
            inspiring people from around the world to discover the beauty of the
            Himalayas, embrace new perspectives, and connect meaningfully with
            the places and people they encounter.
          </p>
        </div>
      </div>
    </section>
  );
}
