import Image from "next/image";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative isolate flex min-h-[115dvh] items-center overflow-hidden bg-[#1C1C1C] text-white">
      <Image
        alt="Himalayan peaks glowing in the last light of sunset"
        className="object-cover object-center"
        fetchPriority="high"
        fill
        sizes="100vw"
        src="/images/trekking-hero.jpg"
      />
      <div aria-hidden="true" className="absolute inset-0 bg-[#1C1C1C]/35" />

      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-20 w-full sm:h-24"
        preserveAspectRatio="none"
        viewBox="0 0 1440 120"
      >
        {/* Back range (faded) */}
        <path
          d="M0 60 L70 40 L130 58 L200 30 L270 56 L330 36 L400 62 L450 46 L520 70 L720 60 L800 40 L860 62 L900 42 L960 66 L1080 58 L1140 44 L1210 70 L1290 46 L1360 64 L1440 42 L1440 120 L0 120 Z"
          fill="#FFF8E6"
          opacity="0.5"
        />

        {/* Front range */}
        <path
          d="M0 92 L60 78 L95 84 L170 44 L205 62 L240 54 L330 88 L390 70 L450 90 L540 38 L575 52 L610 30 L650 6 L690 34 L720 28 L790 76 L850 58 L900 82 L980 40 L1010 55 L1050 36 L1140 90 L1200 66 L1250 80 L1320 52 L1380 70 L1440 60 L1440 120 L0 120 Z"
          fill="#FFF8E6"
        />
      </svg>

      <div
        className="relative flex flex-col items-center translate-y-40 mx-auto w-full max-w-[1460px] px-5 py-20
       sm:px-8 lg:px-16"
      >
        <h1 className="max-w-2xl text-4xl font-bold leading-tight text-center sm:text-5xl lg:text-6xl">
          <span className="block">Explore the</span>
          <span className="block">Himalaya</span>
        </h1>
        <Link
          className="mt-8 inline-flex bg-primary rounded-full px-6 py-3 text-sm font-semibold 
          text-[#1C1C1C] transition-colors hover:bg-[#FFF8E6]"
          href="/contact"
        >
          Plan your trip
        </Link>
      </div>
    </section>
  );
}
