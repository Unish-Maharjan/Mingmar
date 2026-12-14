const highlights = [
  { title: "Nepal", description: "Our home" },
  { title: "Himalayas", description: "Our expertise" },
  { title: "Personal", description: "Our approach" },
];

export default function About() {
  return (
    <section className="bg-[#FFF8E6] py-20 sm:py-34">
      <div className="mx-auto max-w-7xl translate-y-10 px-5 sm:px-8 lg:px-16">
        <p className="mx-auto max-w-3xl text-center text-base leading-7 text-[#1C1C1C] sm:text-lg sm:leading-8">
          Deutsch Mingmar is a Nepal-based trekking and expedition company. We
          create thoughtful journeys through the Himalayas, connecting
          travelers with the landscapes, local cultures, and people that make
          each experience meaningful.
        </p>

        <div className="mt-16 grid grid-cols-1 gap-10 sm:grid-cols-3 sm:gap-6">
          {highlights.map(({ title, description }) => (
            <div className="text-center" key={title}>
              <h2 className="text-3xl font-semibold text-[#1C1C1C] sm:text-4xl">
                {title}
              </h2>
              <p className="mt-2 text-sm uppercase tracking-wide text-[#666666]">
                {description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}