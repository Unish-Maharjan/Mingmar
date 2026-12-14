const details = [
  { label: "Accommodation", value: "Hotels and teahouse lodges" },
  { label: "Meals", value: "Breakfast, lunch, and dinner on trekking days" },
  { label: "Transport", value: "Road travel and Jomsom flights" },
  { label: "Start and finish", value: "Kathmandu" },
];

const highlights = [
  "Explore the walled town of Lo Manthang",
  "Visit Ghar Gompa and the Chhosar cave area",
  "Walk through the Kali Gandaki valley",
  "See the landscape and villages of Upper Mustang",
];

export default function TripDetails() {
  return (
    <section className="border-y border-[#E5E5E5] py-12 sm:py-16" id="trip-details">
      <div className="grid gap-10 md:grid-cols-2">
        <div>
          <h2 className="text-2xl font-bold text-[#1C1C1C] sm:text-3xl">Trip details</h2>
          <dl className="mt-5 divide-y divide-[#E5E5E5] border-y border-[#E5E5E5]">
            {details.map((item) => (
              <div className="grid gap-1 py-3 sm:grid-cols-[150px_1fr]" key={item.label}>
                <dt className="text-sm text-[#666666]">{item.label}</dt>
                <dd className="text-sm font-medium text-[#1C1C1C]">{item.value}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div>
          <h2 className="text-2xl font-bold text-[#1C1C1C] sm:text-3xl">Trip highlights</h2>
          <ul className="mt-5 space-y-3">
            {highlights.map((highlight) => (
              <li className="flex gap-3 text-sm leading-6 text-[#666666]" key={highlight}>
                <span aria-hidden="true" className="mt-2 h-2 w-2 shrink-0 bg-primary" />
                {highlight}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
