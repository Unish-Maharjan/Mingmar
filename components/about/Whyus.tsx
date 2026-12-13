"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { Clock, Heart, Map, Shield, Star, Users } from "lucide-react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const reasons = [
  {
    icon: Users,
    title: "Local mountain guides",
    description:
      "Explore Nepal with guides who know its trails, mountain communities, and changing conditions firsthand. Our local team brings experience, cultural knowledge, and a genuine passion for sharing the Himalayas.",
  },
  {
    icon: Shield,
    title: "Your safety matters",
    description:
      "We carefully plan our itineraries with acclimatization, weather conditions, and trail safety in mind. Our team prioritizes responsible decisions throughout your journey, including when conditions call for a change of plans.",
  },
  {
    icon: Map,
    title: "Journeys that fit you",
    description:
      "Whether you are planning your first Himalayan trek or returning for a more challenging route, we help you choose an itinerary that matches your interests, experience, schedule, and pace.",
  },
  {
    icon: Star,
    title: "Thoughtfully planned treks",
    description:
      "From trail selection and accommodation to permits and daily logistics, every detail is considered before your journey begins. We aim to make your trekking experience smooth, rewarding, and memorable.",
  },
  {
    icon: Heart,
    title: "Rooted in local communities",
    description:
      "Our journeys connect you with the people, traditions, and landscapes of Nepal. We value local knowledge, respectful travel, and opportunities to support the mountain communities that make these adventures possible.",
  },
  {
    icon: Clock,
    title: "Support throughout",
    description:
      "From your first inquiry to the end of your trek, our team is here to help with planning, travel arrangements, permits, and coordination along the trail, so you can focus on the journey ahead.",
  },
];

export default function WhyChooseUs() {
 

  return (
    <section
      aria-labelledby="why-choose-us-heading"
      className="bg-[#f3f3f3] px-5 py-20 sm:px-8 lg:px-12 lg:py-28"
    
    >
      <div className="mx-auto max-w-7xl">
        <div className="why-intro mx-auto max-w-2xl text-center">
          <h2
            className="font-sans text-3xl font-semibold uppercase leading-tight text-[#1A1A1A] sm:text-4xl"
            id="why-choose-us-heading"
          >
            Why choose us
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-[#666666] sm:text-base">
            Local knowledge, thoughtful planning, and a genuine connection to
            the mountains.
          </p>
        </div>

        <dl className="why-list mt-14 grid gap-x-12 gap-y-12 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3 lg:gap-y-16">
          {reasons.map(({ icon: Icon, title, description }) => (
            <div className="why-item" key={title}>
              <dt className="mt-4 font-sans text-lg font-semibold uppercase leading-snug text-[#1A1A1A] sm:text-xl">
                <Icon
                  aria-hidden="true"
                  className="mb-4 block text-primary"
                  size={32}
                  strokeWidth={1.8}
                />
                {title}
              </dt>
              <dd className="mt-3 text-sm leading-7 text-[#666666] sm:text-base">
                {description}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}