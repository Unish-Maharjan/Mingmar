import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Nepal at a Glance | Deutsch Mingmar",
  description:
    "An overview of Nepal's geography, culture, tourism, national parks, and heritage.",
};

const quickFacts = [
  { label: "Capital", value: "Kathmandu" },
  { label: "Population", value: "~30 Million" },
  { label: "Official Language", value: "Nepali" },
  { label: "Government", value: "Federal Democratic Republic" },
];

const sections = [
  {
    title: "Geography",
    points: [
      "Located in the Himalayas, Nepal is bordered by China to the north and India to the south, east, and west.",
      "It is characterized by diverse topography, including the world’s highest peaks (Mount Everest and others), deep valleys, and lowland Terai plains.",
    ],
  },
  {
    title: "Capital",
    points: [
      "The capital city of Nepal is Kathmandu, which is also its largest city.",
    ],
  },
  {
    title: "Population",
    points: [
      "Nepal has a population of approximately 30 million people.",
    ],
  },
  {
    title: "Languages",
    points: [
      "Nepali is the official language and the most widely spoken.",
      "There is a diversity of languages and dialects spoken throughout the country.",
    ],
  },
  {
    title: "Religions",
    points: [
      "Hinduism is the major religion, followed by Buddhism, Islam, and various other minority faiths.",
      "Nepal is known for its religious tolerance and the harmonious coexistence of different faiths.",
    ],
  },
  {
    title: "Culture",
    points: [
      "Nepal has a rich cultural heritage with a history of art, architecture, music, and dance.",
      "The country is famous for its festivals, including Dashain, Tihar, and Indra Jatra, which are celebrated with great enthusiasm.",
    ],
  },
  {
    title: "Tourism",
    points: [
      "Nepal is a popular destination for trekkers and mountaineers, offering world-renowned trekking routes like the Everest Base Camp trek and the Annapurna Circuit.",
      "Visitors come to explore the Himalayas, enjoy diverse wildlife, and experience the local culture.",
    ],
  },
  {
    title: "Natural Beauty",
    points: [
      "Nepal boasts a stunning landscape that includes the Himalayan mountain range, lush forests, terraced hills, and pristine rivers and lakes.",
      "It is home to some of the world’s most iconic peaks, including Mount Everest, the highest point on Earth.",
    ],
  },
  {
    title: "National Parks & Conservation Areas",
    points: [
      "Nepal has numerous national parks and protected areas, such as Chitwan National Park and Sagarmatha National Park, which are designated UNESCO World Heritage Sites.",
    ],
  },
  {
    title: "Economy",
    points: [
      "Agriculture is the backbone of Nepal’s economy, with tourism, remittances, and handicrafts playing significant roles.",
      "The country is classified as a developing nation with a focus on economic growth and development.",
    ],
  },
  {
    title: "Political Structure",
    points: [
      "Nepal is a federal democratic republic.",
      "The country underwent a significant political transformation in recent years, transitioning from a monarchy to a republic.",
    ],
  },
  {
    title: "Challenges",
    points: [
      "Nepal faces challenges related to political stability, infrastructure development, poverty alleviation, and disaster risk management, especially given its vulnerability to earthquakes and landslides.",
    ],
  },
];

export default function NepalAtAGlancePage() {
  return (
    <main className="bg-[#FFF8E6] text-[#1C1C1C]">
      <section className="relative flex min-h-[55svh] items-end overflow-hidden bg-[#1C1C1C] text-white">
        <Image
          alt="Himalayan peaks in Nepal"
          className="object-cover object-center"
          fill
          priority
          sizes="100vw"
          src="/images/hero.webp"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-black/65 via-black/35 to-black/80"
        />
        <div className="relative z-10 mx-auto w-full max-w-[1280px] px-5 pb-14 pt-32 sm:px-8 lg:px-16">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
            Useful Info
          </p>
          <h1 className="mt-3 text-4xl font-bold uppercase leading-tight sm:text-5xl lg:text-6xl">
            Nepal at a Glance
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/90 sm:text-lg">
            A landlocked country in South Asia known for its stunning natural
            beauty, rich cultural heritage, and the towering Himalayan mountains.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-[1280px] px-5 py-16 sm:px-8 sm:py-20 lg:px-16">
        <div className="grid grid-cols-2 gap-4 border border-[#E5E5E5] bg-white p-6 sm:grid-cols-4 sm:gap-6">
          {quickFacts.map((fact) => (
            <div key={fact.label}>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#666666]">
                {fact.label}
              </p>
              <p className="mt-1 text-base font-semibold text-[#1C1C1C] sm:text-lg">
                {fact.value}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          {sections.map((section) => (
            <article
              className="border border-[#E5E5E5] bg-white p-6 sm:p-7"
              key={section.title}
            >
              <h2 className="text-xl font-bold uppercase text-[#1C1C1C] sm:text-2xl">
                {section.title}
              </h2>
              <ul className="mt-3 space-y-2 text-sm leading-relaxed text-[#666666] sm:text-base">
                {section.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
