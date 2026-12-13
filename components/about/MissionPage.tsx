import Image from "next/image";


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
    title: "Our Mission",
    text: "To create meaningful and thoughtfully organized adventures through local expertise, genuine hospitality, and a commitment to responsible travel, ensuring every journey brings travellers closer to Nepal's landscapes, culture, and communities.",
    image: "/images/trekking-hero.jpg",
    alt: "Trekkers hiking a high-altitude ridge trail toward snow-capped peaks in Nepal",
    gallery: [],
  },
  {
    id: "vision",
    title: "Our Vision",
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
  return (
    <div className="w-full bg-white">
     
      <section
        aria-label="Our missions"
        className="bg-white px-4 py-16 sm:px-6 sm:py-24 lg:px-8 lg:py-28"
      >
        <ol className="mx-auto flex max-w-[1300px] flex-col gap-20 lg:gap-28">
          {missions.map((mission, i) => (
            <li
              key={mission.id}
              className="grid items-center gap-10 md:grid-cols-2 lg:gap-20"
            >
              <div className={i % 2 === 1 ? "md:order-2" : undefined}>
                <div className="group relative aspect-[4/3] w-full overflow-hidden bg-slate-200">
                  <Image
                    src={mission.image}
                    alt={mission.alt}
                    fill
                    sizes="(min-width: 768px) 45vw, 92vw"
                    className="object-cover"
                  />
                </div>
                {mission.gallery.length > 0 && (
                  <div className="mt-3 grid grid-cols-3 gap-3">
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

              <div>
                <h2 className="mt-4 font-mono text-3xl font-bold uppercase tracking-tight text-black sm:text-4xl">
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
