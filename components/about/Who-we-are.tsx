
export default function WhoWeAre() {
  return (
    <section
      aria-labelledby="who-we-are-heading"
      className="px-5 py-16 sm:px-8 sm:py-20 lg:px-16"
    >
      <div className="mx-auto max-w-3xl text-center">
        <div className="max-w-xl mx-auto flex flex-col items-center justify-center">
          <h2
            className="mt-5 max-w-lg font-sans text-3xl font-semibold  leading-tight 
           text-[#1A1A1A] sm:text-4xl"
            id="who-we-are-heading"
          >
               WHO WE ARE
          </h2>
          <p className="mt-5 text-xl leading-7 text-[#666666] sm:text-xl">
            Mingmar is a Nepal-based trekking and adventure
            company built around a deep connection to the Himalayas. With local
            knowledge and a passion for exploration, we create trekking
            experiences that bring travelers closer to Nepal&apos;s
            extraordinary landscapes, rich culture, and mountain communities.
          </p>
        </div>
      </div>
    </section>
  );
}