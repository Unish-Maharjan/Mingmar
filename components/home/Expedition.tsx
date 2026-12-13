import Image from "next/image";

const expeditions = [
  {
    id: "everest-expedition",
    name: "Everest Expedition",
    region: "Everest Region",
    image: "/mingmar%20images/everest-1.jpeg",
    imageAlt: "The Everest massif glowing at sunset",
  },
  {
    id: "kanchenjunga-expedition",
    name: "Kanchenjunga Expedition",
    region: "Eastern Nepal",
    image: "/mingmar%20images/kanchan.jpeg",
    imageAlt: "Snow-covered peaks in the Kanchenjunga region at sunset",
  },
  {
    id: "himalayan-peak-climbing",
    name: "Himalayan Peak Climbing",
    region: "Nepal Himalaya",
    image: "/mingmar%20images/mountain-1.jpeg",
    imageAlt: "A snow-covered Himalayan peak beneath a clear blue sky",
  },
];

export default function Expedition() {
  return (
    <section
      aria-labelledby="expeditions-heading"
      className="bg-white py-20 sm:py-24"
      id="expeditions"
    >
      <div className="mx-auto max-w-[1460px]  px-5 sm:px-8 lg:px-16">
        <h2
          className="mb-8 text-2xl font-semibold text-[#1A1A1A]"
          id="expeditions-heading"
        >
          Himalayan Expeditions
        </h2>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {expeditions.map((expedition) => (
            <article id={expedition.id} key={expedition.name}>
              <div className="relative aspect-[3/4] overflow-hidden rounded-md bg-[#F5F5F5]">
                <Image
                  alt={expedition.imageAlt}
                  className="object-cover"
                  fill
                  sizes="(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 33vw"
                  src={expedition.image}
                />
              </div>
              <p className="mt-4 text-xs text-[#666666]">{expedition.region}</p>
              <h3 className="mt-1 text-xl font-semibold text-[#1A1A1A]">
                {expedition.name}
              </h3>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
