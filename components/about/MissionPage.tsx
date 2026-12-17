"use client";

import { useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger);


export interface MissionItem {
  id: string;
  title: string;
  /** Rich-text HTML from the dashboard (sanitized by the backend on save). */
  html?: string;
  /** Plain text for the static fallback. */
  text?: string;
  image: string;
  alt: string;
  gallery: { src: string; alt: string }[];
}

/** Shown when no missions are published from the dashboard. */
export const STATIC_MISSIONS: MissionItem[] = [
  {
    id: "mission",
    title: "My Mission",
    text: "To create meaningful and thoughtfully organized adventures through local expertise, genuine hospitality, and a commitment to responsible travel, ensuring every journey brings travellers closer to Nepal's landscapes, culture, and communities.",
    image: "/images/trekking-hero.jpg",
    alt: "Trekkers hiking a high-altitude ridge trail toward snow-capped peaks in Nepal",
    gallery: [],
  },
  {
    id: "vision",
    title: "My Vision",
    text: "To become a trusted name in Nepal's adventure tourism, inspiring people from around the world to discover the beauty of the Himalayas, embrace new perspectives, and connect meaningfully with the places and people they encounter.",
    image: "/images/trekking-hero.jpg",
    alt: "Traditional Nepalese stone mountain village along a misty stone-paved trail",
    gallery: [],
  },
];

const bodyClass =
  "font-sans text-base leading-8 text-[#17212B]/80 sm:text-lg [&_a]:text-primary [&_a]:underline [&_li]:mt-2 [&_ol]:list-decimal [&_ol]:pl-6 [&_p+p]:mt-4 [&_strong]:text-[#17212B] [&_ul]:mt-4 [&_ul]:list-disc [&_ul]:pl-6";

export default function MissionPage({
  missions = STATIC_MISSIONS,
}: {
  missions?: MissionItem[];
}) {
  const sectionRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      gsap.utils.toArray<HTMLElement>(".mission-parallax").forEach((container) => {
        const img = container.querySelector(".mission-parallax-img");
        if (!img) return;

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
      });
    },
    { scope: sectionRef },
  );

  return (
    <div className="w-full bg-[#FFF8E6]" ref={sectionRef}>
     
      <section aria-label="Our missions" className="bg-primary">
        <ol className="flex w-full flex-col">
          {missions.map((mission, i) => (
            <li
              key={mission.id}
              className="grid md:grid-cols-2"
            >
              <div className={`w-full ${i % 2 === 1 ? "md:order-2" : ""}`}>
                <div className="mission-parallax group relative h-[70vh] w-full  overflow-hidden bg-slate-200">
                  <Image
                    src={mission.image}
                    alt={mission.alt}
                    fill
                    sizes="(min-width: 768px) 50vw, 100vw"
                    className="mission-parallax-img scale-120 object-cover"
                  />
                </div>
                {mission.gallery.length > 0 && (
                  <div className="mt-3 grid grid-cols-3 gap-3 px-4">
                    {mission.gallery.slice(0, 3).map((img) => (
                      <div key={img.src} className="relative aspect-square overflow-hidden bg-slate-200">
                        <Image
                          src={img.src}
                          alt={img.alt}
                          fill
                          sizes="(min-width: 768px) 15vw, 30vw"
                          className="object-cover"
                        />
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div
                className={`flex w-full flex-col justify-center px-6 py-12 sm:px-10 md:h-[50vh] lg:px-16 ${
                  i % 2 === 0 ? "text-right" : "text-left"
                }`}
              >
                <h2 className="font-mono text-3xl font-bold uppercase tracking-tight sm:text-4xl">
                  {mission.title}
                </h2>
                {mission.html ? (
                  <div
                    className={`mt-6 ${bodyClass}`}
                    dangerouslySetInnerHTML={{ __html: mission.html }}
                  />
                ) : (
                  <p className={`mt-6 ${bodyClass}`}>{mission.text}</p>
                )}
              </div>
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}
