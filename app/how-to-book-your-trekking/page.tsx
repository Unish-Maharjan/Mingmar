import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "How to Book Your Trekking | Deutsch Mingmar",
  description:
    "Step-by-step guide on how to book your trekking adventure in Nepal, from choosing a route to permits, deposits, and pre-trek briefing.",
};

const bookingSteps = [
  {
    title: "Research and Choose Your Trek",
    points: [
      "Research the various trekking regions and routes in Nepal, considering factors like your fitness level, trekking experience, interests, and the season you plan to visit.",
      "Consult guidebooks, online resources, or local trekking agencies to learn about the available treks and their respective features.",
    ],
  },
  {
    title: "Select a Trekking Agency",
    points: [
      "Once you’ve chosen your trek, research and choose a reputable trekking agency in Nepal. Look for agencies with experience, positive reviews, and a commitment to responsible and sustainable trekking practices.",
      "You can also book through international travel agencies that offer Nepal trekking packages.",
    ],
  },
  {
    title: "Contact the Agency",
    points: [
      "Get in touch with the chosen trekking agency through their website, email, or by phone.",
      "Discuss your trekking preferences, including the specific trek, dates, group size, and any additional services you may require.",
    ],
  },
  {
    title: "Itinerary and Cost",
    points: [
      "The agency will provide you with a detailed itinerary and a breakdown of the cost, which typically includes permits, guide and porter fees, accommodations, meals, transportation, and other inclusions.",
      "Carefully review the itinerary and cost, making sure it aligns with your expectations.",
    ],
  },
  {
    title: "Permits and Documentation",
    points: [
      "Ensure you have the necessary permits for your chosen trek, such as the TIMS (Trekkers’ Information Management System) card and the required national park or conservation area permits.",
      "The trekking agency can assist you in obtaining these permits.",
    ],
  },
  {
    title: "Payment and Deposit",
    points: [
      "Typically, you’ll be required to pay a deposit to confirm your booking. The payment process may vary among trekking agencies. Make sure you understand their payment terms and conditions.",
    ],
  },
  {
    title: "Travel Arrangements",
    points: [
      "Book your international flight to Nepal, arriving in Kathmandu, the capital and the gateway to most trekking regions.",
      "Coordinate with the trekking agency regarding your arrival date and time so they can arrange for airport pickup and initial accommodations in Kathmandu.",
    ],
  },
  {
    title: "Pre-Trek Briefing",
    points: [
      "Prior to your trek, the agency will conduct a pre-trek briefing in Kathmandu. This session includes essential information about the trek, gear requirements, and a chance to address any questions or concerns.",
    ],
  },
  {
    title: "Gear Rental or Purchase",
    points: [
      "If you don’t have all the necessary trekking gear, you can rent or purchase it in Kathmandu or in trekking hubs like Pokhara.",
    ],
  },
  {
    title: "Embark on Your Trek",
    points: [
      "With your permits in hand, necessary gear, and a guide and/or porter if you’ve chosen to have one, you’ll start your trek from the designated trailhead.",
    ],
  },
  {
    title: "Enjoy Your Trek",
    points: [
      "Follow the itinerary, listen to your guide’s advice, and acclimatize properly to the altitude. Enjoy the stunning landscapes, unique culture, and local hospitality along the way.",
    ],
  },
  {
    title: "Completion and Feedback",
    points: [
      "Once you’ve completed your trek, return to Kathmandu and settle any outstanding payments with the agency.",
      "Provide feedback to the agency to help them improve their services and assist future trekkers.",
    ],
  },
];

export default function HowToBookYourTrekkingPage() {
  return (
    <main className="bg-[#FFF8E6] text-[#1C1C1C]">
      <section className="relative flex min-h-[55svh] items-end overflow-hidden bg-[#1C1C1C] text-white">
        <Image
          alt="Himalayan mountain peaks"
          className="object-cover object-center"
          fill
          priority
          sizes="100vw"
          src="/images/hero-1.jpg"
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
            How to Book Your Trek
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/90 sm:text-lg">
            Booking a trekking adventure in Nepal involves several steps to
            ensure a smooth and enjoyable experience.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-[1280px] px-5 py-16 sm:px-8 sm:py-20 lg:px-16">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {bookingSteps.map((step, index) => (
            <article
              className="border border-[#E5E5E5] bg-white p-6 sm:p-7"
              key={step.title}
            >
              <p className="text-xs font-semibold uppercase tracking-wider text-primary">
                Step {String(index + 1).padStart(2, "0")}
              </p>
              <h2 className="mt-2 text-xl font-bold uppercase text-[#1C1C1C] sm:text-2xl">
                {step.title}
              </h2>
              <ul className="mt-3 space-y-2 text-sm leading-relaxed text-[#666666] sm:text-base">
                {step.points.map((point) => (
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
