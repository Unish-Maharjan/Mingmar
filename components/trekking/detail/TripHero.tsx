import Image from "next/image";
import Link from "next/link";
import Button from "@/components/ui/Button";

export default function TripHero() {
  return (
    <section className="relative isolate flex min-h-[62dvh] items-end overflow-hidden bg-[#1C1C1C] text-white">
      <Image
        alt="Upper Mustang’s high desert landscape in the Himalayas"
        className="object-cover object-center"
        fill
        priority
        sizes="100vw"
        src="/mingmar%20images/upper-mustang.jpeg"
      />
      <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-r from-[#1C1C1C]/80 via-[#1C1C1C]/45 to-[#1C1C1C]/15" />
      <div className="relative z-10 mx-auto w-full max-w-[1460px] px-5 pb-12 pt-32 sm:px-8 sm:pb-16 lg:px-16">
        <nav aria-label="Breadcrumb" className="mb-6 text-sm text-white/80">
          <ol className="flex items-center gap-2">
            <li><Link className="hover:text-white" href="/">Home</Link></li>
            <li aria-hidden="true">/</li>
            <li><Link className="hover:text-white" href="/trekking">Trekking</Link></li>
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="text-white">Upper Mustang</li>
          </ol>
        </nav>
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-primary sm:text-sm">
          Mustang Region · 16 Days
        </p>
        <h1 className="max-w-4xl text-5xl font-bold leading-tight sm:text-6xl lg:text-8xl">
          Upper Mustang Trek
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-7 text-white/90 sm:text-lg">
          Explore remote villages, ancient monasteries, and the wide-open landscapes of Nepal’s rain-shadow region.
        </p>
        <Button className="mt-7" href="/customize-trip">Plan your trek</Button>
      </div>
    </section>
  );
}
