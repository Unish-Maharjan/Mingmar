"use client";

import { useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const principles = [
  {
    number: "01",
    title: "Learn from local knowledge",
    text: "Let the people and places along the route shape the journey.",
  },
  {
    number: "02",
    title: "Travel with respect",
    text: "Make room for local customs and the character of each community.",
  },
  {
    number: "03",
    title: "Carry the story with you",
    text: "Leave with more than photographs: take home a deeper connection.",
  },
];

export default function HisPhilosophy() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".ph-content", {
          opacity: 0,
          y: 20,
          duration: 0.8,
          ease: "power3.out",
          stagger: 0.12,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 72%",
            once: true,
          },
        });
      });
      return () => mm.revert();
    },
    { scope: sectionRef },
  );

  return (
    <section
      aria-labelledby="his-philosophy-heading"
      className="bg-white py-16 text-[#1C1C1C] sm:py-20 lg:py-24"
      ref={sectionRef}
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
        <h2
          className="ph-content mb-10 text-4xl font-bold leading-tight text-center text-[#1C1C1C] sm:mb-12 sm:text-5xl"
          id="his-philosophy-heading"
        >
          The mountains are more than a destination.
        </h2>

        <div className="grid items-center gap-10 md:grid-cols-2 lg:gap-16">
        <div className="ph-content relative aspect-[4/5] max-h-[620px] overflow-hidden bg-[#1C1C1C]">
          <Image
            alt="Mingmar Sherpa in the Himalayas"
            className="object-cover object-top"
            fill
            sizes="(max-width: 767px) 100vw, 45vw"
            src="/mingmar%20images/mingmar.jpeg"
          />
        </div>

        <div>
          <ol className="border-t border-[#E5E5E5]">
            {principles.map((principle) => (
              <li className="ph-content grid grid-cols-[3rem_1fr] gap-4 border-b border-[#E5E5E5] py-6 sm:py-7" key={principle.number}>
                <span className="pt-1 text-sm font-semibold text-primary">{principle.number}</span>
                <div>
                  <h3 className="text-xl font-semibold text-[#1C1C1C] sm:text-2xl">{principle.title}</h3>
                  <p className="mt-2 text-base leading-7 text-[#666666]">{principle.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
        </div>
      </div>
    </section>
  );
}
