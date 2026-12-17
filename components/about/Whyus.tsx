import { Compass, Heart, Users } from "lucide-react";

const reasons = [
  {
    icon: Compass,
    title: "Experience",
    description:
      "With years of guiding treks and exploring the world’s most iconic trails, I have the experience needed to make your adventure safe and unforgettable.",
  },
  {
    icon: Users,
    title: "Local Connections",
    description:
      "I have strong relationships with local communities, which means you’ll have the chance to experience genuine and unique cultural interactions.",
  },
  {
    icon: Heart,
    title: "Passion",
    description:
      "My enthusiasm for trekking and the great outdoors is infectious. I’m here to inspire and motivate you to push your limits and embrace the natural world.",
  },
];

export default function WhyChooseUs() {
 

  return (
    <section
      aria-labelledby="why-choose-us-heading"
      className="bg-[#f3f3f3] px-5 py-20 sm:px-8 bg-background lg:px-12 lg:py-28"
    
    >
      <div className="mx-auto max-w-7xl">
        <div className="why-intro mx-auto max-w-2xl text-center">
          <h2
            className="font-sans text-3xl font-semibold uppercase leading-tight text-[#1C1C1C] sm:text-4xl"
            id="why-choose-us-heading"
          >
            Why choose us
          </h2>

        </div>

        <dl className="why-list mt-14 grid gap-x-12 gap-y-12 sm:grid-cols-2 text-center lg:mt-16 lg:grid-cols-3 lg:gap-y-16">
          {reasons.map(({ icon: Icon, title, description }) => (
            <div className="why-item" key={title}>
              <dt className="mt-4 font-sans text-lg font-semibold uppercase leading-snug text-[#1C1C1C] sm:text-xl">
                <Icon
                  aria-hidden="true"
                  className="mx-auto mb-4 block text-primary"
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