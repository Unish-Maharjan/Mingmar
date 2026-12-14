import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Recommended Medical Kits | Deutsch Mingmar",
  description:
    "Essential medical kit items and health preparation for trekking in Nepal's remote and high-altitude terrain.",
};

const medicalItems = [
  {
    title: "Personal Medications",
    description:
      "If you have any prescription medications, make sure you have an ample supply for the duration of your trek. Carry a copy of your prescription as well.",
  },
  {
    title: "Pain Relievers",
    description:
      "Acetaminophen or ibuprofen can help with pain relief and reduce fever.",
  },
  {
    title: "Antibiotics",
    description:
      "Broad-spectrum antibiotics for common infections such as respiratory or gastrointestinal infections. Consult a medical professional for the appropriate type and dosage.",
  },
  {
    title: "Antidiarrheal Medication",
    description:
      "Medications like loperamide can help alleviate symptoms of diarrhea.",
  },
  {
    title: "Rehydration Salts",
    description:
      "Electrolyte packets or oral rehydration solutions to treat dehydration.",
  },
  {
    title: "Water Purification",
    description:
      "Water purification tablets, a portable water filter, or a UV purifier to ensure access to safe drinking water during the trek.",
  },
  {
    title: "First Aid Supplies",
    description:
      "Include bandages, adhesive tape, gauze pads, antiseptic wipes, scissors, and tweezers.",
  },
  {
    title: "Blister Treatment",
    description:
      "Moleskin, blister patches, or specialized blister treatment products.",
  },
  {
    title: "Wound Dressing Materials",
    description:
      "Sterile bandages, wound closure strips, and antiseptic ointment.",
  },
  {
    title: "Medical Gloves",
    description: "Disposable medical gloves for infection prevention.",
  },
  {
    title: "Thermometer",
    description:
      "A digital thermometer to monitor your body temperature in case of illness.",
  },
  {
    title: "Medical Tools",
    description: "Medical scissors, forceps, and a small mirror.",
  },
  {
    title: "Tourniquet",
    description:
      "In case of severe bleeding, a tourniquet can be a lifesaver.",
  },
  {
    title: "Prescription for Emergency Medications",
    description:
      "If you have severe allergies or other medical conditions requiring specific medications like an EpiPen, carry these with you, along with a doctor’s note explaining their use.",
  },
  {
    title: "Insect Repellent",
    description:
      "Insect repellent sprays or lotions to protect against insect bites and diseases like malaria.",
  },
  {
    title: "Sunscreen",
    description:
      "High-SPF sunscreen to protect your skin from the sun’s intense rays at higher altitudes.",
  },
  {
    title: "Lip Balm",
    description: "With sunblock to prevent dry, chapped lips.",
  },
  {
    title: "Hand Sanitizer",
    description:
      "To maintain good hand hygiene, especially in areas where access to clean water and soap is limited.",
  },
  {
    title: "Pulse Oximeter",
    description:
      "This device measures your oxygen saturation, which can be valuable at high altitudes to monitor your health.",
  },
  {
    title: "Personal Toiletries",
    description:
      "Personal hygiene items such as toothbrush, toothpaste, and toilet paper.",
  },
  {
    title: "Diamox",
    description:
      "Some trekkers carry acetazolamide (Diamox) for altitude sickness prevention, but it should only be used under medical guidance.",
  },
  {
    title: "Emergency Contact Information",
    description:
      "Carry a list of emergency contacts, including local emergency numbers and your embassy or consulate details.",
  },
];

export default function RecommendedMedicalKitsPage() {
  return (
    <main className="bg-[#FFF8E6] text-[#1C1C1C]">
      <section className="relative flex min-h-[55svh] items-end overflow-hidden bg-[#1C1C1C] text-white">
        <Image
          alt="Himalayan peaks at twilight with prayer flags"
          className="object-cover object-center"
          fill
          priority
          sizes="100vw"
          src="/images/Twilight Himalayan Peaks and Prayer Flags.png"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-black/65 via-black/35 to-black/80"
        />
        <div className="relative z-10 mx-auto w-full max-w-[1280px] px-5 pb-14 pt-32 sm:px-8 lg:px-16">
          <h1 className="text-4xl font-bold uppercase leading-tight sm:text-5xl lg:text-6xl">
            Recommended Medical Kits
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/90 sm:text-lg">
            When trekking in Nepal, it’s important to be prepared for various
            health-related issues and injuries that may occur in remote and
            rugged terrain. Carrying a well-stocked medical kit is essential for
            your safety and well-being.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-[1280px] px-5 py-16 sm:px-8 sm:py-20 lg:px-16">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {medicalItems.map((item) => (
            <article
              className="border border-[#E5E5E5] bg-white p-6 sm:p-7"
              key={item.title}
            >
              <h2 className="text-xl font-bold uppercase text-[#1C1C1C] sm:text-2xl">
                {item.title}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#666666] sm:text-base">
                {item.description}
              </p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
