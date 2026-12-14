import Image from "next/image";

const columns = [
  {
    offset: true,
    images: [
      { src: "/images/help/help-1.jfif", alt: "Himalayan community support" },
      { src: "/images/help/help-2.jfif", alt: "Local mountain village outreach" },
    ],
  },
  {
    offset: false,
    images: [
      { src: "/images/help/help-3.jfif", alt: "Trekking team in the Himalayas" },
      { src: "/images/help/help-4.jfif", alt: "Supporting mountain families" },
    ],
  },
  {
    offset: true,
    images: [
      { src: "/images/help/help-5.jfif", alt: "Education and trail initiatives" },
    ],
  },
  {
    offset: false,
    images: [
      { src: "/images/help/help-6.jfif", alt: "High-altitude expedition team" },
    ],
  },
  {
    offset: true,
    images: [
      { src: "/images/help/help-7.jfif", alt: "Community gathering in Nepal" },
    ],
  },
  {
    offset: false,
    images: [
      { src: "/images/help/help-8.jfif", alt: "Himalayan peaks and local life" },
    ],
  },
  {
    offset: true,
    images: [
      { src: "/images/help/help-1.jfif", alt: "Mountain trail stewardship" },
      { src: "/images/help/help-3.jfif", alt: "Local guides and porters" },
    ],
  },
  {
    offset: false,
    images: [
      { src: "/images/help/help-5.jfif", alt: "Himalayan heritage and culture" },
      { src: "/images/help/help-7.jfif", alt: "Giving back to mountain regions" },
    ],
  },
];

export default function BeyondMountain() {
  return (
    <section className="bg-[#FFF8E6] py-20 sm:py-24">
      <div className="mx-auto max-w-[1460px] px-5 sm:px-8 lg:px-16">
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-8">
          {columns.map((column, colIndex) => (
            <div
              className={`flex flex-col gap-3 ${
                column.offset ? "lg:mt-8" : ""
              }`}
              key={colIndex}
            >
              {column.images.map((image, imgIndex) => (
                <div
                  className="relative aspect-[3/4] w-full overflow-hidden"
                  key={`${colIndex}-${imgIndex}`}
                >
                  <Image
                    alt={image.alt}
                    className="object-cover"
                    fill
                    sizes="(max-width: 640px) 50vw, (max-width: 1024px) 25vw, 12.5vw"
                    src={image.src}
                  />
                </div>
              ))}
            </div>
          ))}
        </div>

        <div className="mx-auto mt-10 max-w-xl text-center lg:-mt-32">
          <h2 className="mt-4 text-3xl font-bold uppercase leading-tight text-[#1C1C1C] sm:text-4xl lg:text-5xl">
            Giving Back to the Himalaya
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-[#666666] sm:text-base">
            Every journey with Deutsch Mingmar goes beyond the summit. We work
            closely with local communities, porters, and mountain villages to
            support education, sustainable trails, and lasting livelihoods
            across the Himalayas.
          </p>
        </div>
      </div>
    </section>
  );
}
