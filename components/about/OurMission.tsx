"use client";

import { useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const bodyClass =
  "font-sans text-base leading-8 text-[#17212B]/80 sm:text-lg [&_a]:text-primary [&_a]:underline [&_li]:mt-2 [&_ol]:list-decimal [&_ol]:pl-6 [&_p+p]:mt-4 [&_strong]:text-[#17212B] [&_ul]:mt-4 [&_ul]:list-disc [&_ul]:pl-6";

export default function OurMission() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      const img = sectionRef.current?.querySelector(".mission-parallax-img");
      const container = sectionRef.current?.querySelector(".mission-parallax");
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
      aria-labelledby="our-mission-heading"
      className="w-full bg-[#FFF8E6] pb-16 md:pb-24"
      ref={sectionRef}
    >
      <div className="grid md:grid-cols-2">
        <div className="w-full">
          <div className="mission-parallax relative h-[70vh] w-full overflow-hidden bg-slate-200">
            <Image
              alt="Trekkers hiking a high-altitude ridge trail toward snow-capped peaks in Nepal"
              className="mission-parallax-img scale-120 object-cover"
              fill
              sizes="(min-width: 768px) 50vw, 100vw"
              src="/images/trekking-hero.jpg"
            />
          </div>
        </div>

        <div className="flex w-full flex-col justify-center px-6 py-12 text-right sm:px-10 md:h-[70vh] lg:px-16">
          <h2
            className="font-mono text-5xl font-bold uppercase tracking-tight text-black sm:text-5xl"
            id="our-mission-heading"
          >
            Our Mission
          </h2>
          <p className={`mt-6 text-2xl! ${bodyClass}`}>
            To create meaningful and thoughtfully organized adventures through
            local expertise, genuine hospitality, and a commitment to
            responsible travel, ensuring every journey brings travellers closer
            to Nepal&apos;s landscapes, culture, and communities.
          </p>
        </div>
      </div>
    </section>
  );
}
