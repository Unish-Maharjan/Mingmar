"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Button from "../ui/Button";

gsap.registerPlugin(ScrollTrigger);

export default function Founder() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        const tl = gsap.timeline({
          defaults: { ease: "power3.out" },
          scrollTrigger: { trigger: root.current, start: "top 70%" },
        });

        tl.from(".f-frame", { opacity: 0, x: -24, y: 24, duration: 0.8 })
          .fromTo(
            ".f-img-wrap",
            { clipPath: "inset(100% 0% 0% 0%)" },
            { clipPath: "inset(0% 0% 0% 0%)", duration: 1.2, ease: "power4.inOut" },
            0
          )
          .from(".f-img", { scale: 1.3, duration: 1.6 }, 0)
          .from(".f-word", { yPercent: 110, duration: 0.9, stagger: 0.12 }, 0.4)
          .from(".f-bar", { scaleX: 0, transformOrigin: "left", duration: 0.8 }, 0.8)
          .from(".f-copy", { opacity: 0, y: 20, duration: 0.8 }, 0.9)
          .from(
            ".f-ridge path",
            { strokeDashoffset: 1, duration: 2, ease: "power2.inOut" },
            0.9
          );
      }, root);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={root}
      aria-labelledby="founder-heading"
      className="flex min-h-[80vh] items-center overflow-hidden px-5 py-12 sm:px-8 lg:px-16"
    >
      <div className="mx-auto grid w-full max-w-7xl items-center gap-8 md:grid-cols-2 lg:gap-16">
        {/* Image */}
        <div className="relative mx-auto h-[55vh] max-h-[640px] md:h-[62vh]">
          <div className="f-frame absolute -bottom-4 -left-4 h-full w-full border-2 border-[#1C1C1C]" />
          <div className="f-img-wrap relative h-full aspect-[4/5] overflow-hidden bg-[#eee]">
            <Image
              alt="Deutsch Mingmar founder Mingmar"
              className="f-img object-cover object-top"
              fill
              sizes="(max-width: 767px) 80vw, 35vw"
              src="/mingmar%20images/mingmar.jpeg"
            />
          </div>
        </div>

        {/* Text */}
        <div className="max-w-xl">
          <h2
            id="founder-heading"
            className="text-3xl font-semibold uppercase leading-tight text-[#1C1C1C] sm:text-4xl lg:text-5xl"
          >
            <span className="block overflow-hidden">
              <span className="f-word inline-block">Meet</span>
            </span>
            <span className="block overflow-hidden">
              <span className="f-word inline-block">Deutsch Mingmar</span>
            </span>
          </h2>



          <p className="f-copy mt-4 text-base leading-7 text-[#666666] sm:text-lg sm:leading-8">
            Hello, adventure seekers! I am Mingmar Sherpa, your trusted trekking guide, and I’m here to take you on an unforgettable journey through the breathtaking landscapes and majestic mountains that the world has to offer.
            
          </p>
          <Button variant="primary" className=" mt-10" href={"/about"}>Learn more..</Button>

          {/* Mountain ridge line that draws itself */}
          {/* <svg
            className="f-ridge mt-6 w-full max-w-xs text-[#1C1C1C]"
            viewBox="0 0 300 60"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M0 55 L50 20 L80 40 L130 5 L180 45 L220 25 L300 55"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinejoin="round"
              pathLength={1}
              strokeDasharray={1}
              strokeDashoffset={0}
            />
          </svg> */}
        </div>
      </div>
    </section>
  );
}