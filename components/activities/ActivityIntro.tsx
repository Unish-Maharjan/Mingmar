import Image from "next/image";

const photos = [
  {
    src: "/adventure/rafting.webp",
    alt: "White water rafting through Himalayan river rapids.",
    className: "row-span-2",
  },
  {
    src: "/adventure/bungee-jumping.webp",
    alt: "Bungee jumping over a deep mountain river gorge in Nepal.",
    className: "",
  },
  {
    src: "/adventure/jungle.webp",
    alt: "Wildlife safari through the subtropical forests of Chitwan.",
    className: "",
  },
];

export default function ActivityIntro() {
  return (
    <section
      aria-labelledby="activity-intro-heading"
      className="bg-[#FFF8E6] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto grid max-w-[1460px] items-center gap-10 px-5 sm:px-8 lg:grid-cols-2 lg:gap-16 lg:px-16">
        <div className="grid aspect-[0.9/1] grid-cols-[0.78fr_1.12fr] grid-rows-2 gap-3 sm:aspect-[1.15/1] sm:gap-4">
          {photos.map((photo) => (
            <div
              className={`relative min-h-0 overflow-hidden ${photo.className}`}
              key={photo.src}
            >
              <Image
                alt={photo.alt}
                className="object-cover"
                fill
                sizes="(max-width: 1023px) 100vw, 50vw"
                src={photo.src}
              />
            </div>
          ))}
        </div>

        <div>
          <h2
            className="text-3xl font-bold leading-tight text-[#1C1C1C] sm:text-4xl"
            id="activity-intro-heading"
          >
            Beyond the Trails, Into the Action
          </h2>
          <p className="mt-5 text-base leading-7 text-[#666666] sm:text-lg sm:leading-8">
            Nepal offers far more than high-altitude trekking. From soaring
            above Pokhara valley and leaping into Himalayan river gorges to
            navigating white-water rapids and exploring Chitwan&apos;s wildlife
            reserves, Deutsch Mingmar arranges every adventure with trusted
            local operators and safety-first coordination.
          </p>
        </div>
      </div>
    </section>
  );
}
