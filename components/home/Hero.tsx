import Image from "next/image";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative isolate flex min-h-[110dvh] items-center overflow-hidden bg-[#1A1A1A] text-white">
      <Image
        alt="Himalayan peaks glowing in the last light of sunset"
        className="object-cover object-center"
        fetchPriority="high"
        fill
        sizes="100vw"
        src="/images/hero.webp"
      />
      <div aria-hidden="true" className="absolute inset-0 bg-[#1A1A1A]/35" />

      <div className="relative flex flex-col items-center translate-y-40 mx-auto w-full max-w-[1460px] px-5 py-20 sm:px-8 lg:px-16">
        <h1 className="max-w-2xl text-4xl font-bold leading-tight text-center sm:text-5xl lg:text-6xl">
          <span className="block">Explore the</span>
          <span className="block">Himalaya</span>
        </h1>
        <Link
          className="mt-8 inline-flex bg-primary px-6 py-3 text-sm font-semibold text-[#1A1A1A] transition-colors hover:bg-white"
          href="/contact"
        >
          Plan your trip
        </Link>
      </div>
    </section>
  );
}
