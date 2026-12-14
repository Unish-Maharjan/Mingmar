import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ExternalLink } from "lucide-react";

export const metadata: Metadata = {
  title: "Nepal Visa Information | Deutsch Mingmar",
  description:
    "Tourist visa fees, visa on arrival steps, required documents, extensions, and official immigration resources for Nepal.",
};

const visaFees = [
  { duration: "15 Days", fee: "$30" },
  { duration: "30 Days", fee: "$50" },
  { duration: "90 Days", fee: "$125" },
];

const arrivalSteps = [
  {
    title: "Complete the Application",
    description:
      "Fill out the online tourist visa application before travelling or use the kiosk at the airport.",
  },
  {
    title: "Pay the Visa Fee",
    description:
      "Pay the applicable fee through the available payment facilities.",
  },
  {
    title: "Visit Immigration",
    description:
      "Present your passport, application confirmation and payment receipt to the immigration officer.",
  },
  {
    title: "Receive Your Visa",
    description:
      "Once approved, your tourist visa will be issued.",
  },
];

const requiredDocuments = [
  "A valid passport with at least six months of validity.",
  "A completed Nepal tourist visa application.",
  "A recent passport-sized photograph, if requested.",
  "Your travel and accommodation details.",
  "Visa payment confirmation or the required payment.",
];

const trekkerNotes = [
  "Check your visa eligibility before departure, as some nationalities must obtain a visa through a Nepalese diplomatic mission.",
  "Carry your passport and visa details throughout your journey.",
  "Check whether your trekking destination requires additional permits.",
  "Keep copies of your travel documents in a secure location.",
  "Allow sufficient time for immigration procedures upon arrival.",
];

const officialResources = [
  { label: "Department of Immigration", href: "https://www.immigration.gov.np/" },
  { label: "Online Visa Application", href: "https://nepaliport.immigration.gov.np/" },
  { label: "Nepal Tourism Board", href: "https://ntb.gov.np/" },
];

export default function NepalVisaInformationPage() {
  return (
    <main className="bg-[#FFF8E6] text-[#1C1C1C]">
      <section className="relative flex min-h-[55svh] items-end overflow-hidden bg-[#1C1C1C] text-white">
        <Image
          alt="Trekkers on a Himalayan trail in Nepal"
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
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
            Useful Info
          </p>
          <h1 className="mt-3 text-4xl font-bold uppercase leading-tight sm:text-5xl lg:text-6xl">
            Nepal Visa Information
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/90 sm:text-lg">
            Planning a trekking adventure in Nepal? Most international visitors
            can obtain a tourist visa on arrival at Tribhuvan International
            Airport in Kathmandu.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-[1280px] space-y-10 px-5 py-16 sm:px-8 sm:py-20 lg:px-16">
        <article className="border border-[#E5E5E5] bg-white p-6 sm:p-8">
          <h2 className="text-2xl font-bold uppercase text-[#1C1C1C]">
            1. Tourist Visa Fees
          </h2>
          <p className="mt-2 text-sm text-[#666666] sm:text-base">
            Nepal offers three main tourist visa durations for international
            visitors.
          </p>
          <div className="mt-6 overflow-x-auto">
            <table className="w-full max-w-md border-collapse text-left text-sm sm:text-base">
              <thead>
                <tr className="border-b border-[#E5E5E5] text-xs font-semibold uppercase tracking-wider text-[#666666]">
                  <th className="py-3 pr-4">Visa Duration</th>
                  <th className="py-3 text-right">Fee (USD)</th>
                </tr>
              </thead>
              <tbody>
                {visaFees.map((row) => (
                  <tr className="border-b border-[#E5E5E5] last:border-b-0" key={row.duration}>
                    <td className="py-3 pr-4 font-medium text-[#1C1C1C]">
                      {row.duration}
                    </td>
                    <td className="py-3 text-right font-semibold text-[#1C1C1C]">
                      {row.fee}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-sm text-[#666666]">
            All three options are multiple-entry tourist visas. Your permitted
            stay begins from the date of entry into Nepal.
          </p>
        </article>

        <article className="border border-[#E5E5E5] bg-white p-6 sm:p-8">
          <h2 className="text-2xl font-bold uppercase text-[#1C1C1C]">
            2. Visa on Arrival
          </h2>
          <p className="mt-2 text-sm text-[#666666] sm:text-base">
            Visitors eligible for a visa on arrival can complete the process at
            Tribhuvan International Airport.
          </p>
          <ol className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {arrivalSteps.map((step, index) => (
              <li
                className="border border-[#E5E5E5] bg-[#FFF8E6]/50 p-4"
                key={step.title}
              >
                <p className="text-xs font-semibold uppercase tracking-wider text-primary">
                  Step {index + 1}
                </p>
                <h3 className="mt-1 text-base font-semibold text-[#1C1C1C]">
                  {step.title}
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-[#666666]">
                  {step.description}
                </p>
              </li>
            ))}
          </ol>
          <p className="mt-4 text-sm text-[#666666]">
            You can also apply for a visa through a Nepalese embassy or
            diplomatic mission before travelling.
          </p>
        </article>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <article className="border border-[#E5E5E5] bg-white p-6 sm:p-8">
            <h2 className="text-2xl font-bold uppercase text-[#1C1C1C]">
              3. Required Documents
            </h2>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-relaxed text-[#666666] sm:text-base">
              {requiredDocuments.map((doc) => (
                <li key={doc}>{doc}</li>
              ))}
            </ul>
            <p className="mt-4 text-sm font-medium text-[#1C1C1C]">
              Keep digital and printed copies of your important travel documents.
            </p>
          </article>

          <article className="border border-[#E5E5E5] bg-white p-6 sm:p-8">
            <h2 className="text-2xl font-bold uppercase text-[#1C1C1C]">
              4. Visa Extensions
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#666666] sm:text-base">
              If you wish to stay in Nepal longer than your initial visa permits,
              you can apply for an extension through the Department of
              Immigration.
            </p>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-relaxed text-[#666666] sm:text-base">
              <li>
                Tourist visas can generally be extended up to a combined maximum
                of 150 days per calendar year.
              </li>
              <li>
                The standard extension fee is USD 3 per additional day, subject
                to the minimum extension requirement.
              </li>
              <li>Apply before your current visa expires.</li>
            </ul>
            <p className="mt-4 text-sm font-medium text-[#1C1C1C]">
              Avoid overstaying your permitted period.
            </p>
          </article>

          <article className="border border-[#E5E5E5] bg-white p-6 sm:p-8">
            <h2 className="text-2xl font-bold uppercase text-[#1C1C1C]">
              5. Important Information for Trekkers
            </h2>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-relaxed text-[#666666] sm:text-base">
              {trekkerNotes.map((note) => (
                <li key={note}>{note}</li>
              ))}
            </ul>
            <p className="mt-4 text-sm font-medium text-[#1C1C1C]">
              Please note: A Nepal tourist visa does not replace trekking permits
              or other regional entry requirements.
            </p>
          </article>

          <article className="border border-[#E5E5E5] bg-white p-6 sm:p-8">
            <h2 className="text-2xl font-bold uppercase text-[#1C1C1C]">
              6. Visa Exemptions
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#666666] sm:text-base">
              Certain visitors may qualify for visa-free or complimentary
              tourist visa arrangements.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-[#666666] sm:text-base">
              These include eligible Indian nationals, children under 10, certain
              SAARC nationals, Chinese nationals and qualifying Non-Resident
              Nepalis.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-[#666666] sm:text-base">
              Eligibility and conditions vary by nationality and category. Check
              the latest official immigration rules before travelling.
            </p>
          </article>
        </div>

        <article className="border border-[#E5E5E5] bg-white p-6 sm:p-8">
          <h2 className="text-2xl font-bold uppercase text-[#1C1C1C]">
            7. Useful Official Resources
          </h2>
          <p className="mt-2 text-sm text-[#666666] sm:text-base">
            For the latest visa requirements, applications and immigration
            updates, refer to the official Government of Nepal websites.
          </p>
          <ul className="mt-4 flex flex-wrap gap-4">
            {officialResources.map((resource) => (
              <li key={resource.href}>
                <a
                  className="inline-flex items-center gap-2 border border-[#E5E5E5] px-4 py-2 text-sm font-medium text-[#1C1C1C] transition-colors hover:border-primary hover:bg-primary"
                  href={resource.href}
                  rel="noreferrer"
                  target="_blank"
                >
                  {resource.label}
                  <ExternalLink aria-hidden="true" size={14} />
                </a>
              </li>
            ))}
          </ul>
        </article>
      </section>
    </main>
  );
}
