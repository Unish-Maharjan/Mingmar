"use client";
import Image from "next/image";
import Button from "@/components/ui/Button";


export default function Finalcta() {
  return (
    <section
      aria-labelledby="final-cta-heading"
      className="h-[64svh] min-h-dvh  sm:h-[74svh] py-16 px-25 lg:h-[90svh]"
    >
      <div className="relative h-full rounded-[50px] w-full overflow-hidden">
        <Image
          src="/mingmar images/image-1.jpeg"
          alt="Snow-covered Himalayan peaks rising above the clouds"
          fill
          sizes="100vw"
          className="object-cover object-top"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-linear-to-b from-black/55 via-black/25 to-black/45"
        />

        <div className="relative z-10 mx-auto flex h-full mt-5 max-w-xl flex-col items-center px-5 pt-8 text-center text-white sm:pt-10 lg:pt-12">
          <p className="text-xs font-medium uppercase tracking-wider sm:text-sm">
            Explore with us
          </p>
          <h2
            id="final-cta-heading"
            className="mt-3 max-w-lg text-3xl font-semibold uppercase leading-tight tracking-tight drop-shadow-sm sm:text-4xl lg:text-5xl"
          >
            Mountains are waiting for you
          </h2>
          <Button
            href="/contact"
            variant="primary"
            className="mt-8"
          >
            Explore with us
          </Button>
        </div>
      </div>
    </section>
  );
}
