import Image from "next/image";
import Link from "next/link";

const treks = [
  {
    name: "Kanchenjunga",
    subtitle: "Base Camp Trek",
    image: "/images/hero.webp",
    clipPath: "polygon(0% 18%, 0% 62%, 47% 67%)",
  },
  {
    name: "Upper Mustang",
    subtitle: "Trek",
    image: "/images/footer.png",
    clipPath: "polygon(0% 0%, 29% 0%, 48% 66%, 0% 16%)",
  },
  {
    name: "Langtang",
    subtitle: "Valley Trek",
    image: "/images/trekking-hero.jpg",
    clipPath: "polygon(30.5% 0%, 69.5% 0%, 51% 66%, 49% 66%)",
  },
  {
    name: "Annapurna",
    subtitle: "Circuit Trek",
    image: "/images/hero-1.jpg",
    clipPath: "polygon(71% 0%, 100% 0%, 100% 16%, 52% 66%)",
  },
  {
    name: "Manaslu",
    subtitle: "Circuit Trek",
    image: "/images/mountain.png",
    clipPath: "polygon(100% 18%, 100% 62%, 53% 67%)",
  },
];

export default function Camera() {
  return (
    <section className="w-full bg-[#FFF8E6]">
      {/* Desktop fan-out camera projection */}
      <div className="relative hidden h-[160vh] w-full overflow-hidden bg-[#FFF8E6] md:block">
          {treks.map((trek) => (
            <Link
              className="absolute inset-0 block"
              href="/trekking"
              key={trek.name}
              style={{ clipPath: trek.clipPath }}
            >
              <Image
                alt={`${trek.name} ${trek.subtitle}`}
                className="object-cover"
                fill
                sizes="100vw"
                src={trek.image}
              />
            </Link>
          ))}

          {/* <div className="pointer-events-none absolute bottom-6 left-6 z-20 max-w-xs lg:bottom-8 lg:left-10">
            <h2 className="text-2xl font-bold uppercase leading-tight text-[#1C1C1C] lg:text-3xl">
              Top 5 Treks in Nepal Besides Everest Base Camp
            </h2>
          </div> */}

          <div className="pointer-events-none absolute bottom-0 left-1/2 z-20 h-[55vh] w-full -translate-x-1/2 -translate-y-15">
            <Image
              alt="Camera lens capturing Himalayan treks"
              className="object-contain scale-130   object-bottom"
              fill
              
              sizes="100vw"
              src="/images/camera-1.png"
            />
          </div>
        </div>

        {/* Mobile fallback */}
        <div className="px-5 py-16 sm:px-8 md:hidden">
          <h2 className="text-2xl font-bold uppercase leading-tight text-[#1C1C1C]">
            Top 5 Treks in Nepal Besides Everest Base Camp
          </h2>
          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {treks.map((trek) => (
              <Link
                className="relative block aspect-[4/3] overflow-hidden rounded-lg border border-[#E5E5E5]"
                href="/trekking"
                key={trek.name}
              >
                <Image
                  alt={`${trek.name} ${trek.subtitle}`}
                  className="object-cover"
                  fill
                  sizes="(max-width: 639px) 100vw, 50vw"
                  src={trek.image}
                />
              </Link>
            ))}
          </div>
        </div>
    </section>
  );
}
