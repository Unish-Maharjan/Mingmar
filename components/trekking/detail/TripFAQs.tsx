const questions = [
  {
    question: "How long is the Upper Mustang trek?",
    answer: "This itinerary is planned over 16 days, including travel to and from the trail.",
  },
  {
    question: "How challenging is the route?",
    answer: "The project’s Upper Mustang package lists the trek as easy to moderate. It includes several long walking days and high-altitude sections.",
  },
  {
    question: "Can I adjust the itinerary?",
    answer: "Contact the team with your preferred dates and travel plans to discuss a suitable itinerary.",
  },
];

export default function TripFAQs() {
  return (
    <section className="py-12 sm:py-16" id="faqs">
      <div className="max-w-3xl">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">Before you go</p>
        <h2 className="mt-2 text-3xl font-bold text-[#1C1C1C] sm:text-4xl">Frequently asked questions</h2>
        <div className="mt-6 border-t border-[#E5E5E5]">
          {questions.map((item) => (
            <details className="group border-b border-[#E5E5E5]" key={item.question}>
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 text-left font-semibold text-[#1C1C1C]">
                {item.question}
                <span aria-hidden="true" className="text-lg text-primary group-open:rotate-45">+</span>
              </summary>
              <p className="pb-4 pr-8 text-sm leading-6 text-[#666666]">{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
