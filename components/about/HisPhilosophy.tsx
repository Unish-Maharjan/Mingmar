"use client";

import { useRef } from "react";
import Image from "next/image";
import { BookOpen, Compass, HeartHandshake } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const principles = [
  {
    icon: Compass,
    title: "Learn from local knowledge",
    text: "Let the people and places along the route shape the journey.",
  },
  {
    icon: HeartHandshake,
    title: "Travel with respect",
    text: "Make room for local customs and the character of each community.",
  },
  {
    icon: BookOpen,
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
        <div className="ph-content mx-auto mb-12 max-w-2xl text-center lg:mb-16">
          <h2
            className="text-4xl font-bold leading-tight text-[#1C1C1C] sm:text-5xl"
            id="his-philosophy-heading"
          >
            The mountains are more than a destination.
          </h2>
       
        </div>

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

          <ul className="border-t border-[#E5E5E5]">
            {principles.map((principle) => {
              const Icon = principle.icon;
              return (
                <li
                  className="ph-content grid grid-cols-[2.5rem_1fr] gap-5 border-b border-[#E5E5E5] py-6 sm:py-8"
                  key={principle.title}
                >
                  <span className="pt-1 text-primary">
                    <Icon aria-hidden="true" className="h-7 w-7" />
                  </span>
                  <div>
                    <h3 className="text-xl font-semibold text-[#1C1C1C] sm:text-2xl">
                      {principle.title}
                    </h3>
                    <p className="mt-2 text-base leading-7 text-[#666666]">{principle.text}</p>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
