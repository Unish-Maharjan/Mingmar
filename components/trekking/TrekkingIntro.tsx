import Image from "next/image";

const photos = [
  {
    src: "/mingmar%20images/lantang.jpeg",
    alt: "A traveler looks toward the snow-covered Himalayan range.",
    className: "row-span-2",
  },
  {
    src: "/mingmar%20images/trekking.jpeg",
    alt: "A trekker follows a high mountain trail beneath the Himalayas.",
    className: "",
  },
  {
    src: "/mingmar%20images/manaslu-view.webp",
    alt: "A Himalayan village and monastery beneath a snow-covered mountain.",
    className: "",
  },
];

export default function TrekkingIntro() {
  return (
    <section
      aria-labelledby="trekking-intro-heading"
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
            id="trekking-intro-heading"
          >
            Your Adventure, Guided by Experience
          </h2>
          <p className="mt-5 text-base leading-7 text-[#666666] sm:text-lg sm:leading-8">
            At Deutsch Mingmar, your safety, comfort, and trust come first.
            From experienced local guides and carefully planned itineraries to
            reliable on-ground support, we take care of the details so you can
            explore Nepal with confidence. Every journey is thoughtfully
            crafted around your interests, pace, and preferences because your
            adventure deserves more than just a destination. It deserves a team
            you can trust.
          </p>
        </div>
      </div>
    </section>
  );
}