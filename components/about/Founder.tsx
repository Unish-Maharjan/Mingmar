import Image from "next/image";
import Link from "next/link";

export default function Founder() {
  return (
    <section
      aria-labelledby="founder-heading"
      className="px-5 py-16 sm:px-8 sm:py-20 lg:px-16"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-10 md:grid-cols-2 lg:gap-16">
        <div className="relative mx-auto aspect-[4/5] w-full max-w-md overflow-hidden">
          <Image
            alt="Deutsch Mingmar founder Mingmar"
            className="object-cover object-top"
            fill
            sizes="(max-width: 767px) 90vw, 40vw"
            src="/mingmar%20images/mingmar.jpeg"
          />
        </div>

        <div className="max-w-xl">
          <h2
            className="text-3xl font-semibold uppercase leading-tight text-[#1A1A1A] sm:text-4xl lg:text-5xl"
            id="founder-heading"
          >
            Meet our founder
          </h2>
          <p className="mt-4 text-base leading-7 text-[#666666] sm:text-lg sm:leading-8">
            Behind every journey with Deutsch Mingmar is a deep-rooted
            connection to the mountains of Nepal.
            Behind every journey with Deutsch Mingmar is a deep-rooted
            connection to the mountains of Nepal.
            Behind every journey with Deutsch Mingmar is a deep-rooted
            connection to the mountains of Nepal.
            Behind every journey with Deutsch Mingmar is a deep-rooted
            connection to the mountains of Nepal.
          </p>
        </div>
      </div>
    </section>
  );
}
