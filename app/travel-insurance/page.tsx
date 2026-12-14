import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Travel Insurance | Deutsch Mingmar",
  description:
    "Mandatory travel insurance requirements for trekking in Nepal, including medical coverage and emergency helicopter evacuation.",
};

const requirements = [
  {
    title: "Minimum Coverage",
    value: "USD 100,000",
    description:
      "We recommend that your travel insurance policy is worth a minimum of USD 100,000.",
  },
  {
    title: "Medical & Evacuation",
    value: "Mandatory",
    description:
      "Travel Insurance is mandatory for all customers looking to travel in Nepal and must cover both medical and emergency evacuation costs.",
  },
  {
    title: "Helicopter Rescue",
    value: "High-Altitude",
    description:
      "Your policy must cover the cost of helicopter rescue and ground evacuation from the Himalayas in case of major accidents or acute mountain sickness (AMS).",
  },
];

export default function TravelInsurancePage() {
  return (
    <main className="bg-[#FFF8E6] text-[#1C1C1C]">
      <section className="relative flex min-h-[55svh] items-end overflow-hidden bg-[#1C1C1C] text-white">
        <Image
          alt="Himalayan mountain landscape in Nepal"
          className="object-cover object-center"
          fill
          priority
          sizes="100vw"
          src="/images/trekking-hero.jpg"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-black/65 via-black/35 to-black/80"
        />
        <div className="relative z-10 mx-auto w-full max-w-[1280px] px-5 pb-14 pt-32 sm:px-8 lg:px-16">
          <h1 className="text-4xl font-bold uppercase leading-tight sm:text-5xl lg:text-6xl">
            Travel Insurance
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/90 sm:text-lg">
            Travel Insurance is mandatory for all customers looking to travel in
            Nepal. The Travel Insurance must cover both the medical and
            emergency evacuation cost.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-[1280px] space-y-10 px-5 py-16 sm:px-8 sm:py-20 lg:px-16">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {requirements.map((item) => (
            <article
              className="border border-[#E5E5E5] bg-white p-6 sm:p-7"
              key={item.title}
            >
              <h2 className="text-sm font-semibold uppercase tracking-wider text-[#666666]">
                {item.title}
              </h2>
              <p className="mt-2 text-2xl font-bold text-[#1C1C1C]">
                {item.value}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-[#666666] sm:text-base">
                {item.description}
              </p>
            </article>
          ))}
        </div>

        <article className="border border-[#E5E5E5] bg-white p-6 sm:p-8">
          <h2 className="text-2xl font-bold uppercase text-[#1C1C1C]">
            Why Helicopter &amp; Altitude Coverage Matters
          </h2>
          <div className="mt-4 space-y-4 text-sm leading-relaxed text-[#666666] sm:text-base">
            <p>
              The beauty of the Himalayas comes with great risks. It is always
              best to prepare for any unforeseen risks that may occur while
              traveling. There are many insurance companies that offer travel
              insurance services over the internet. You can choose from a wide
              variety of insurance companies as per your convenience.
              Especially when it comes to trekking in Nepal, there is always a
              narrow chance of minor health issues, injuries and most
              importantly – altitude sickness.
            </p>
            <p>
              It is crucial that you choose an insurance policy that covers the
              cost of the helicopter rescue from the mountains in case of major
              accidents and acute mountain sickness (AMS). During such extreme
              cases of an emergency evacuation, a helicopter service is the only
              way out of the mountains. This includes a rescue team for both –
              ground evacuation and rescue. Which is why we require your travel
              insurances to cover the cost of helicopter services and evacuation
              from the Himalayas.
            </p>
            <p className="font-medium text-[#1C1C1C]">
              It is always better to be safe than sorry.
            </p>
            <p>
              Before you plan your trip with us, do make sure that your travel
              insurance covers all the costs mentioned above from a reliable
              company.
            </p>
          </div>
        </article>
      </section>
    </main>
  );
}
