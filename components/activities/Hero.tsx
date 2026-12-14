import Image from "next/image";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative isolate flex min-h-[110dvh] items-center overflow-hidden bg-[#1C1C1C] text-white">
      <Image
        alt="Paraglider flying above the scenic Pokhara valley and Himalayas"
        className="object-cover object-center"
        fetchPriority="high"
        fill
        sizes="100vw"
        src="/adventure/rafting.webp"
      />
      <div aria-hidden="true" className="absolute inset-0 bg-[#1C1C1C]/40" />

      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-20 w-full sm:h-24"
        preserveAspectRatio="none"
        viewBox="0 0 1440 120"
      >
      </svg>

      <div className="relative mx-auto flex w-full max-w-[1460px] translate-y-40 flex-col items-center px-5 py-20 sm:px-8 lg:px-16">
        <h1 className="max-w-2xl text-center text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
          <span className="block">Adventure</span>
          <span className="block">Activities</span>
        </h1>
        <Link
          className="mt-8 inline-flex rounded-full bg-primary px-6 py-3 text-sm font-semibold text-[#1C1C1C] transition-colors hover:bg-[#FFF8E6]"
          href="/contact"
        >
          Plan your activity
        </Link>
      </div>
    </section>
  );
}
