import type { Metadata } from "next";
import Image from "next/image";
import Button from "@/components/ui/Button";
import Blog from "@/components/about/Blog";

export const metadata: Metadata = {
  title: "Discovering Kathmandu Valley | Deutsch Mingmar",
  description:
    "Explore the temples, courtyards, and living traditions that make Nepal’s capital valley so distinctive.",
};

const seasons = [
  {
    season: "Spring (March–May)",
    detail: "Pleasant temperatures and clear days, ideal for sightseeing.",
  },
  {
    season: "Autumn (September–November)",
    detail:
      "Generally clear skies and comfortable weather, making it a popular season for visitors.",
  },
  {
    season: "Winter (December–February)",
    detail:
      "Cooler temperatures, but often suitable for cultural exploration.",
  },
  {
    season: "Monsoon (June–August)",
    detail:
      "Frequent rainfall and cloudy conditions, although the valley becomes beautifully green.",
  },
];

export default function DiscoveringKathmanduValleyPage() {
  return (
    <main className="bg-[#FFF8E6] text-[#1C1C1C]">
      <section className="relative flex min-h-[55svh] items-end overflow-hidden bg-[#1C1C1C] text-white">
        <Image
          alt="Discovering Kathmandu Valley"
          className="object-cover object-center"
          fill
          priority
          sizes="100vw"
          src="/mingmar images/patan.jpeg"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-black/65 via-black/35 to-black/80"
        />
        <div className="relative z-10 mx-auto w-full max-w-[1280px] px-5 pb-14 pt-32 text-center sm:px-8 lg:px-16">
          <h1 className="mx-auto max-w-3xl text-4xl font-bold uppercase leading-tight sm:text-5xl lg:text-6xl">
            Discovering Kathmandu Valley
          </h1>
          
        </div>
      </section>

      <article className="mx-auto max-w-[820px] space-y-10 px-5 py-16 text-center sm:px-8 sm:py-20">
      
        <p className="text-base leading-relaxed text-[#1C1C1C] sm:text-lg">
          Kathmandu Valley is more than Nepal&apos;s gateway to the Himalayas.
          It is a place where centuries of history, ancient architecture,
          vibrant festivals, and everyday life come together. From peaceful
          temple courtyards to lively traditional markets, every corner offers
          something worth discovering.
        </p>

        <section className="space-y-4">
          <h2 className="text-2xl font-bold uppercase text-[#1C1C1C] sm:text-3xl">
            A Valley Rich in History and Culture
          </h2>
          <p className="text-base leading-relaxed text-[#666666]">
            Kathmandu Valley is home to three historic cities: Kathmandu,
            Bhaktapur, and Lalitpur (Patan). Each has its own character,
            architectural heritage, and cultural traditions.
          </p>
          <p className="text-base leading-relaxed text-[#666666]">
            The valley&apos;s historic centres are renowned for their
            traditional Newari architecture, intricately carved wooden windows,
            pagoda-style temples, and beautifully designed courtyards.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-bold uppercase text-[#1C1C1C] sm:text-3xl">
            Kathmandu: The Heart of the Valley
          </h2>
          <p className="text-base leading-relaxed text-[#666666]">
            Begin your exploration in Kathmandu, the cultural and historical
            heart of Nepal.
          </p>
          <p className="text-base leading-relaxed text-[#666666]">
            Visit Kathmandu Durbar Square, where ancient palaces, temples, and
            traditional buildings reflect the artistic heritage of the Kathmandu
            Valley.
          </p>
          <p className="text-base leading-relaxed text-[#666666]">
            Continue to Swayambhunath, also known as the Monkey Temple, situated
            on a hill overlooking the city. Its iconic white stupa and colourful
            prayer flags create one of Kathmandu&apos;s most recognisable
            landmarks.
          </p>
          <p className="text-base leading-relaxed text-[#666666]">
            Pashupatinath Temple, situated along the Bagmati River, offers an
            opportunity to understand the importance of Hindu traditions and
            spiritual practices in Nepal.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-bold uppercase text-[#1C1C1C] sm:text-3xl">
            Bhaktapur: A Journey into the Past
          </h2>
          <p className="text-base leading-relaxed text-[#666666]">
            Bhaktapur offers a glimpse into traditional Newari life and
            architecture.
          </p>
          <p className="text-base leading-relaxed text-[#666666]">
            Walk through Bhaktapur Durbar Square, admire the famous Nyatapola
            Temple, and explore narrow streets lined with traditional brick
            houses and artisan workshops.
          </p>
          <p className="text-base leading-relaxed text-[#666666]">
            The city is also known for its pottery, woodcarving, traditional
            foods, and distinctive local culture.
          </p>
          <p className="text-base leading-relaxed text-[#666666]">
            Take your time here. Some of the most memorable experiences come
            from simply wandering through its historic neighbourhoods.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-bold uppercase text-[#1C1C1C] sm:text-3xl">
            Patan: The City of Fine Arts
          </h2>
          <p className="text-base leading-relaxed text-[#666666]">
            Patan, also known as Lalitpur, is celebrated for its craftsmanship
            and artistic traditions.
          </p>
          <p className="text-base leading-relaxed text-[#666666]">
            Explore Patan Durbar Square, visit its temples and courtyards, and
            discover the workshops where local artisans continue traditional
            metalwork, woodcarving, and stone sculpture.
          </p>
          <p className="text-base leading-relaxed text-[#666666]">
            The city&apos;s rich artistic heritage makes it an essential stop
            for anyone interested in Nepal&apos;s history and culture.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-bold uppercase text-[#1C1C1C] sm:text-3xl">
            Experience the Living Traditions
          </h2>
          <p className="text-base leading-relaxed text-[#666666]">
            Kathmandu Valley is not simply a collection of historical monuments.
            It is a living cultural landscape.
          </p>
          <p className="text-base leading-relaxed text-[#666666]">
            Traditional festivals, religious ceremonies, local markets, and
            community gatherings remain part of everyday life.
          </p>
          <p className="text-base leading-relaxed text-[#666666]">
            If your visit coincides with celebrations such as Indra Jatra or
            Bisket Jatra, you may witness some of the valley&apos;s most vibrant
            cultural traditions.
          </p>
          <p className="text-base leading-relaxed text-[#666666]">
            Take time to sample traditional Newari cuisine, observe local
            craftsmanship, and interact respectfully with the communities that
            preserve these traditions.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-bold uppercase text-[#1C1C1C] sm:text-3xl">
            Best Time to Explore Kathmandu Valley
          </h2>
          <p className="text-base leading-relaxed text-[#666666]">
            Kathmandu Valley can be explored throughout the year.
          </p>
          <ul className="space-y-3 border-t border-[#E5E5E5] pt-4">
            {seasons.map((item) => (
              <li
                className="border-b border-[#E5E5E5] pb-3 text-base leading-relaxed text-[#666666]"
                key={item.season}
              >
                <strong className="text-[#1C1C1C]">{item.season}:</strong>{" "}
                {item.detail}
              </li>
            ))}
          </ul>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-bold uppercase text-[#1C1C1C] sm:text-3xl">
            Make Kathmandu Valley Part of Your Nepal Journey
          </h2>
          <p className="text-base leading-relaxed text-[#666666]">
            Whether you are preparing for a Himalayan trek or simply discovering
            Nepal, Kathmandu Valley offers a meaningful introduction to the
            country&apos;s history, people, and traditions.
          </p>
          <p className="text-base leading-relaxed text-[#666666]">
            Spend a few days exploring its historic cities before heading towards
            the mountains. You may discover that some of your most memorable
            moments in Nepal happen before the trek even begins.
          </p>
        </section>
      </article>
      <Blog/>
    </main>
  );
}
