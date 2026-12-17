"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const introText =
  "Hello, adventure seekers! I am Mingmar Sherpa, your trusted trekking guide, and I’m here to take you on an unforgettable journey through the breathtaking landscapes and majestic mountains that the world has to offer. Whether you’re an experienced hiker or a novice explorer, I’m passionate about sharing the wonders of the great outdoors with you. Let me tell you a bit more about my background and what you can expect when you embark on a trek with me.";

const words = introText.split(" ");

export default function WhoWeAre() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 65%",
            end: "+=40%",
            scrub: 0.6, // smooths the scroll so it doesn't feel jittery
            anticipatePin: 1,
          },
        });

        tl.fromTo(
          ".who-word",
          { opacity: 0.15, color: "#666666", y: 6 },
          {
            opacity: 1,
            color: "#1C1C1C",
            y: 0,
            ease: "power1.out",
            duration: 1,
            stagger: 0.12, // each word starts slightly after the last
          },
        );
      });
      // useGSAP cleans everything up on unmount, no manual revert needed
    },
    { scope: sectionRef },
  );

  return (
    <section
      ref={sectionRef}
      className="px-5 py-16 sm:px-8 sm:py-20 lg:px-16"
    >
      <div className="mx-auto max-w-5xl text-center">
        {/* Screen readers read the full sentence once, not word by word */}
        <p
          aria-label={introText}
          className="text-2xl leading-[1.5] text-[#1C1C1C] sm:text-3xl"
        >
          {words.map((word, index) => (
            <span
              key={`${word}-${index}`}
              aria-hidden="true"
              className="who-word inline-block will-change-[opacity,transform]"
            >
              {word}
              {index < words.length - 1 ? "\u00A0" : ""}
            </span>
          ))}
        </p>
      </div>
    </section>
  );
}