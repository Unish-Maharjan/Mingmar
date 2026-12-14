import Image from "next/image";

export default function OurStory() {
  return (
    <section
      aria-labelledby="our-story-heading"
      className="px-5 py-16 sm:px-8 sm:py-20 lg:px-16"
      id="our-story"
    >
      <div className="mx-auto max-w-[1460px]">
        <header className="max-w-3xl">
          <p className="flex items-center gap-3 text-xs font-semibold tracking-[0.12em] text-[#666666]">
            
            OUR STORY
          </p>
          <h2
            className="mt-5 max-w-2xl font-sans text-3xl font-semibold leading-tight tracking-tight text-[#1C1C1C] sm:text-4xl lg:text-5xl"
            id="our-story-heading"
          >
            Every Great Journey Has a Beginning.
          </h2>
        </header>

        <figure className="relative mt-8 ml-auto h-[58vw] min-h-[240px] max-h-[560px] w-full overflow-hidden sm:mt-10 sm:h-[42vw] lg:w-[90%]">
          <Image
            alt="Namche Bazaar nestled beneath the Himalayan mountains"
            className="object-cover"
            fill
            sizes="(max-width: 639px) 100vw, (max-width: 1023px) 92vw, 82vw"
            src="/mingmar%20images/namche-bazar.webp"
          />
          <figcaption className="absolute bottom-4 left-4 bg-[#FFF8E6] px-3 py-2 text-xs text-[#1C1C1C]">
            Namche Bazaar · Khumbu Region
          </figcaption>
        </figure>

        <div className="mt-9 grid gap-7 md:grid-cols-[0.8fr_1.2fr] md:gap-12">
          <div className="max-w-md">
            <p className="font-sans text-xl font-medium leading-8 text-[#1C1C1C]">
              The Himalayas have always been more than mountains.
            </p>
            <p className="mt-3 text-sm leading-7 text-[#666666] sm:text-base">
              They represent adventure, resilience, culture, and a way of life
              deeply connected to the people of Nepal.
            </p>
          </div>

          <div className="space-y-5 border-t border-[#E5E5E5] pt-6 text-sm leading-7 text-[#666666] sm:text-base md:border-l md:border-t-0 md:pl-8 md:pt-0">
            <p>
              Three Diamond Adventures was built around this connection and a
              desire to share the extraordinary experiences Nepal has to offer.
              What inspires us is not simply reaching mountain destinations,
              but creating journeys that allow travelers to experience the
              landscapes, traditions, and hospitality that make Nepal special.
            </p>
            <p>
              From remote mountain trails to the welcoming communities along
              the way, we believe the most memorable adventures are shaped by
              the people you meet and the stories you carry home.
            </p>
            <p>
              Today, our purpose remains the same: to connect people with the
              Himalayas through thoughtfully organized trekking experiences and
              genuine local hospitality.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
