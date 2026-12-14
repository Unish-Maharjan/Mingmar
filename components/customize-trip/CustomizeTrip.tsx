"use client";

import Image from "next/image";
import { useState, type FormEvent } from "react";
import {
  BedDouble,
  CalendarDays,
  Check,
  ChevronLeft,
  ChevronRight,
  CircleDollarSign,
  MapPin,
  Minus,
  Plus,
  Users,
} from "lucide-react";

const steps = [
  { label: "Travelers", icon: Users },
  { label: "Dates", icon: CalendarDays },
  { label: "Destination", icon: MapPin },
  { label: "Accommodation", icon: BedDouble },
  { label: "Budget", icon: CircleDollarSign },
  { label: "Contact", icon: Check },
];

const destinations = [
  { name: "Everest Base Camp", region: "Everest Region", image: "/mingmar%20images/ebc-view.jpeg" },
  { name: "Annapurna Base Camp", region: "Annapurna Region", image: "/mingmar%20images/annapurna.jpg.jpeg" },
  { name: "Langtang Valley", region: "Langtang Region", image: "/mingmar%20images/lantang.jpeg" },
  { name: "Manaslu Circuit", region: "Manaslu Region", image: "/mingmar%20images/manaslu.jpeg" },
  { name: "Upper Mustang", region: "Mustang Region", image: "/mingmar%20images/upper-mustang.jpeg" },
  { name: "Mardi Himal Trek", region: "Annapurna Region", image: "/mingmar%20images/mardi-himal.jpeg" },
];

const fieldClass =
  "mt-2 w-full rounded-md border border-[#E5E5E5] bg-white px-4 py-3 text-sm text-[#1C1C1C]";
const optionClass =
  "flex cursor-pointer items-center gap-3 rounded-xl border border-[#E5E5E5] bg-white p-4 text-sm text-[#1C1C1C]";

type TripDetails = {
  travelers: number;
  groupType: string;
  startDate: string;
  endDate: string;
  flexibleDates: boolean;
  destinations: string[];
  accommodation: string;
  budget: string;
  name: string;
  email: string;
  phone: string;
  notes: string;
};

const initialDetails: TripDetails = {
  travelers: 2,
  groupType: "Couple",
  startDate: "",
  endDate: "",
  flexibleDates: false,
  destinations: [],
  accommodation: "Tea house",
  budget: "",
  name: "",
  email: "",
  phone: "",
  notes: "",
};

export default function CustomizeTrip() {
  const [step, setStep] = useState(0);
  const [details, setDetails] = useState(initialDetails);
  const [submitted, setSubmitted] = useState(false);

  function update<K extends keyof TripDetails>(key: K, value: TripDetails[K]) {
    setDetails((current) => ({ ...current, [key]: value }));
  }

  function toggleDestination(name: string) {
    update(
      "destinations",
      details.destinations.includes(name)
        ? details.destinations.filter((destination) => destination !== name)
        : [...details.destinations, name],
    );
  }

  function continueStep(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (step < steps.length - 1) {
      setStep((current) => current + 1);
      document.getElementById("trip-planner")?.scrollIntoView({ behavior: "smooth", block: "start" });
      return;
    }
    setSubmitted(true);
  }

  return (
    <main className="bg-[#FFF8E6] pb-16">
      <section className="mx-auto w-full max-w-[1200px] px-4 pt-24 sm:px-6 sm:pt-28 md:px-8">
        <div className="relative isolate flex min-h-[360px] items-end overflow-hidden rounded-2xl border border-[#1C1C1C]/10 bg-[#1C1C1C] px-5 pb-8 text-white sm:min-h-[42vh] sm:rounded-3xl sm:px-10 sm:pb-10 md:min-h-[48vh] md:px-14 lg:min-h-[52vh] lg:px-16 lg:pb-14">
          <Image
            alt="Himalayan mountains above a trekking trail"
            className="object-cover object-center"
            fill
            priority
            sizes="(max-width: 768px) 100vw, 1200px"
            src="/images/trekking-hero.jpg"
          />
          <div aria-hidden="true" className="absolute inset-0 bg-[#1C1C1C]/55" />
          <div className="relative z-10 max-w-3xl">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-primary sm:text-sm">
              Your journey, your way
            </p>
            <h1 className="text-4xl leading-tight sm:text-5xl md:text-6xl">
              Customize your trip
            </h1>
            <p className="mt-4 max-w-2xl text-sm leading-6 text-white/90 sm:text-base sm:leading-7">
              Tell us how you want to travel. We’ll shape a Himalayan itinerary around your pace, dates, and budget.
            </p>
          </div>
        </div>
      </section>

      <section
        aria-labelledby="planner-title"
        className="mx-auto w-full max-w-[1200px] scroll-mt-20 px-5 py-8 sm:px-8 sm:py-12 lg:px-12"
        id="trip-planner"
      >
        <h2 className="sr-only" id="planner-title">Plan your trip</h2>

        <ol aria-label="Trip planning steps" className="mx-auto mb-8 grid max-w-4xl grid-cols-6 sm:mb-10">
          {steps.map(({ label, icon: Icon }, index) => {
            const complete = index < step;
            const active = index === step;
            return (
              <li className="relative flex min-w-0 flex-col items-center" key={label}>
                {index > 0 && (
                  <span
                    aria-hidden="true"
                    className={`absolute right-1/2 top-5 -z-0 h-px w-full sm:top-6 ${index <= step ? "bg-primary" : "bg-[#E5E5E5]"}`}
                  />
                )}
                <span
                  aria-current={active ? "step" : undefined}
                  className={`relative z-10 flex h-10 w-10 items-center justify-center rounded-full sm:h-12 sm:w-12 ${active || complete ? "bg-primary text-[#1C1C1C]" : "border border-[#E5E5E5] bg-[#FFF8E6] text-[#666666]"}`}
                >
                  {complete ? <Check aria-hidden="true" size={18} /> : <Icon aria-hidden="true" size={18} />}
                </span>
                <span className={`mt-2 hidden text-center text-xs sm:block ${active ? "font-semibold text-[#1C1C1C]" : "text-[#666666]"}`}>
                  {label}
                </span>
              </li>
            );
          })}
        </ol>

        <div className="mx-auto max-w-3xl border-t border-[#E5E5E5] pt-7 sm:pt-9">
          {submitted ? (
            <div className="py-8 text-center" role="status">
              <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-primary text-[#1C1C1C]">
                <Check aria-hidden="true" size={26} />
              </span>
              <h2 className="mt-5 text-2xl text-[#1C1C1C] sm:text-3xl">Your trip details are ready</h2>
              <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-[#666666]">
                Message delivery isn’t connected yet. Your selections are shown below so you can share them with our team.
              </p>
              <dl className="mx-auto mt-6 grid max-w-xl gap-3 border-y border-[#E5E5E5] py-5 text-left text-sm sm:grid-cols-2">
                <Summary label="Travelers" value={`${details.travelers} · ${details.groupType}`} />
                <Summary label="Dates" value={details.startDate && details.endDate ? `${details.startDate} to ${details.endDate}` : "Dates to be confirmed"} />
                <Summary label="Destinations" value={details.destinations.join(", ") || "Open to suggestions"} />
                <Summary label="Accommodation" value={details.accommodation} />
                <Summary label="Budget per person" value={details.budget || "Open to suggestions"} />
                <Summary label="Contact" value={`${details.name} · ${details.email}`} />
              </dl>
              <button
                className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#1C1C1C] hover:text-primary"
                onClick={() => { setSubmitted(false); setStep(0); }}
                type="button"
              >
                Plan another trip <ChevronRight aria-hidden="true" size={16} />
              </button>
            </div>
          ) : (
            <form onSubmit={continueStep}>
              <div className="mb-6">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#666666]">Step {step + 1} of {steps.length}</p>
                <h2 className="mt-2 text-2xl text-[#1C1C1C] sm:text-3xl">{stepHeadings[step]}</h2>
                <p className="mt-2 text-sm leading-6 text-[#666666]">{stepDescriptions[step]}</p>
              </div>

              {step === 0 && (
                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-[#1C1C1C]" htmlFor="travelers">Number of travelers</label>
                    <div className="mt-2 flex h-12 max-w-xs items-center justify-between rounded-md border border-[#E5E5E5] bg-white px-2">
                      <button aria-label="Decrease travelers" className="flex h-9 w-9 items-center justify-center text-[#1C1C1C] disabled:opacity-40" disabled={details.travelers <= 1} onClick={() => update("travelers", details.travelers - 1)} type="button"><Minus size={16} /></button>
                      <output className="text-sm font-semibold tabular-nums text-[#1C1C1C]" id="travelers">{details.travelers}</output>
                      <button aria-label="Increase travelers" className="flex h-9 w-9 items-center justify-center text-[#1C1C1C] disabled:opacity-40" disabled={details.travelers >= 20} onClick={() => update("travelers", details.travelers + 1)} type="button"><Plus size={16} /></button>
                    </div>
                  </div>
                  <fieldset>
                    <legend className="mb-2 text-sm font-medium text-[#1C1C1C]">Who’s traveling?</legend>
                    <div className="grid gap-3 sm:grid-cols-2">
                      {["Solo", "Couple", "Family", "Friends / group"].map((type) => (
                        <label className={`${optionClass} ${details.groupType === type ? "border-[#1C1C1C]" : ""}`} key={type}>
                          <input checked={details.groupType === type} className="accent-[#F5B700]" name="groupType" onChange={() => update("groupType", type)} type="radio" value={type} />
                          {type}
                        </label>
                      ))}
                    </div>
                  </fieldset>
                </div>
              )}

              {step === 1 && (
                <div className="space-y-5">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <label className="text-sm font-medium text-[#1C1C1C]">Preferred start date<input className={fieldClass} min={new Date().toISOString().slice(0, 10)} onChange={(event) => update("startDate", event.target.value)} type="date" value={details.startDate} /></label>
                    <label className="text-sm font-medium text-[#1C1C1C]">Preferred end date<input className={fieldClass} min={details.startDate || new Date().toISOString().slice(0, 10)} onChange={(event) => update("endDate", event.target.value)} type="date" value={details.endDate} /></label>
                  </div>
                  <label className={`${optionClass} max-w-lg`}>
                    <input checked={details.flexibleDates} className="accent-[#F5B700]" onChange={(event) => update("flexibleDates", event.target.checked)} type="checkbox" />
                    My dates are flexible
                  </label>
                </div>
              )}

              {step === 2 && (
                <fieldset>
                  <legend className="mb-3 text-sm font-medium text-[#1C1C1C]">Choose any destinations you’re interested in</legend>
                  <div className="grid gap-3 sm:grid-cols-2">
                    {destinations.map((destination) => {
                      const selected = details.destinations.includes(destination.name);
                      return (
                        <label className={`relative flex cursor-pointer items-center gap-3 overflow-hidden rounded-xl border bg-white p-2 ${selected ? "border-[#1C1C1C]" : "border-[#E5E5E5]"}`} key={destination.name}>
                          <Image alt="" className="h-16 w-20 rounded-lg object-cover" height={64} src={destination.image} width={80} />
                          <span className="min-w-0 flex-1">
                            <span className="block text-sm font-semibold text-[#1C1C1C]">{destination.name}</span>
                            <span className="mt-1 block text-xs text-[#666666]">{destination.region}</span>
                          </span>
                          <input aria-label={destination.name} checked={selected} className="mr-2 h-4 w-4 accent-[#F5B700]" onChange={() => toggleDestination(destination.name)} type="checkbox" />
                        </label>
                      );
                    })}
                  </div>
                  <p className="mt-3 text-xs text-[#666666]">You can select more than one, or leave this open for recommendations.</p>
                </fieldset>
              )}

              {step === 3 && (
                <fieldset>
                  <legend className="mb-3 text-sm font-medium text-[#1C1C1C]">Where would you like to stay?</legend>
                  <div className="grid gap-3 sm:grid-cols-2">
                    {["Tea house", "Camping", "Hotels and lodges", "A mix of options"].map((choice) => (
                      <label className={`${optionClass} ${details.accommodation === choice ? "border-[#1C1C1C]" : ""}`} key={choice}>
                        <input checked={details.accommodation === choice} className="accent-[#F5B700]" name="accommodation" onChange={() => update("accommodation", choice)} type="radio" value={choice} />
                        {choice}
                      </label>
                    ))}
                  </div>
                </fieldset>
              )}

              {step === 4 && (
                <fieldset>
                  <legend className="mb-3 text-sm font-medium text-[#1C1C1C]">Approximate budget per person</legend>
                  <div className="grid gap-3 sm:grid-cols-2">
                    {["Under $1,000", "$1,000–$2,000", "$2,000–$4,000", "$4,000+", "Not sure yet"].map((choice) => (
                      <label className={`${optionClass} ${details.budget === choice ? "border-[#1C1C1C]" : ""}`} key={choice}>
                        <input checked={details.budget === choice} className="accent-[#F5B700]" name="budget" onChange={() => update("budget", choice)} type="radio" value={choice} />
                        {choice}
                      </label>
                    ))}
                  </div>
                </fieldset>
              )}

              {step === 5 && (
                <div className="space-y-4">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <label className="text-sm font-medium text-[#1C1C1C]">Full name<input autoComplete="name" className={fieldClass} onChange={(event) => update("name", event.target.value)} placeholder="Your name" required value={details.name} /></label>
                    <label className="text-sm font-medium text-[#1C1C1C]">Email address<input autoComplete="email" className={fieldClass} onChange={(event) => update("email", event.target.value)} placeholder="you@example.com" required type="email" value={details.email} /></label>
                  </div>
                  <label className="block text-sm font-medium text-[#1C1C1C]">Phone or WhatsApp <span className="font-normal text-[#666666]">(optional)</span><input autoComplete="tel" className={fieldClass} onChange={(event) => update("phone", event.target.value)} placeholder="Include your country code" value={details.phone} /></label>
                  <label className="block text-sm font-medium text-[#1C1C1C]">Anything else we should know? <span className="font-normal text-[#666666]">(optional)</span><textarea className={`${fieldClass} min-h-24 resize-y`} onChange={(event) => update("notes", event.target.value)} placeholder="Interests, experience, or special requests" rows={3} value={details.notes} /></label>
                </div>
              )}

              <div className="mt-8 flex items-center justify-between border-t border-[#E5E5E5] pt-5">
                <button className="inline-flex items-center gap-2 px-1 py-2 text-sm font-medium text-[#1C1C1C] disabled:invisible" disabled={step === 0} onClick={() => setStep((current) => current - 1)} type="button">
                  <ChevronLeft aria-hidden="true" size={17} /> Back
                </button>
                <button className="inline-flex items-center gap-2 bg-primary px-5 py-3 text-sm font-semibold text-[#1C1C1C]" type="submit">
                  {step === steps.length - 1 ? "Review trip" : "Continue"}
                  <ChevronRight aria-hidden="true" size={17} />
                </button>
              </div>
            </form>
          )}
        </div>
      </section>
    </main>
  );
}

const stepHeadings = [
  "Who’s coming along?",
  "When would you like to go?",
  "Where would you like to explore?",
  "Choose your accommodation",
  "What budget do you have in mind?",
  "How can we reach you?",
];

const stepDescriptions = [
  "Tell us a little about your travel group.",
  "Share your preferred travel window. You can keep your dates flexible.",
  "Pick the places that interest you. We can help with the route.",
  "Choose the stay that best fits your trip.",
  "A rough estimate helps us plan the right experience.",
  "Add your details so we can discuss your trip with you.",
];

function Summary({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="text-xs text-[#666666]">{label}</dt>
      <dd className="mt-1 font-medium text-[#1C1C1C]">{value}</dd>
    </div>
  );
}
