const sections = [
  { label: "Overview", href: "#overview" },
  { label: "Itinerary", href: "#itinerary" },
  { label: "Trip details", href: "#trip-details" },
  { label: "Route", href: "#route" },
  { label: "Cost", href: "#cost-details" },
  { label: "FAQs", href: "#faqs" },
];

export default function TripSectionNav() {
  return (
    <nav aria-label="On this page" className="border-b border-[#E5E5E5]">
      <ul className="flex flex-wrap gap-x-6 gap-y-2">
        {sections.map((section) => (
          <li key={section.href}>
            <a className="inline-flex border-b-2 border-transparent py-4 text-sm font-medium text-[#666666] hover:border-primary hover:text-[#1C1C1C]" href={section.href}>
              {section.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
