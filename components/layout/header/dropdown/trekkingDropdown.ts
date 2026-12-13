import type { NavigationDropdownData } from "../NavigationMegaMenu";

export const trekkingDropdown: NavigationDropdownData = {
  heading: "Our Treks",
  columns: [
    {
      title: "Popular Treks",
      links: [
        { label: "Everest Base Camp", href: "/trekking/everest-base-camp" },
        {
          label: "Annapurna Base Camp",
          href: "/trekking/annapurna-base-camp",
        },
        { label: "Manaslu Circuit", href: "/trekking/manaslu-circuit" },
        { label: "Mardi Himal Trek", href: "/trekking/mardi-himal" },
      ],
    },
    {
      title: "Explore by Region",
      links: [
        { label: "Everest Region", href: "/destinations/everest" },
        { label: "Annapurna Region", href: "/destinations/annapurna" },
        { label: "Manaslu Region", href: "/destinations/manaslu" },
        { label: "Langtang Region", href: "/destinations/langtang" },
        { label: "Mustang Region", href: "/destinations/mustang" },
      ],
    },
  ],
  featured: {
    label: "Featured Expedition",
    title: "Everest Base Camp Trek",
    description: "Journey to the foot of the world's highest mountain.",
    duration: "14 Days",
    difficulty: "Challenging",
    region: "Everest Region",
    image: "/mingmar%20images/ebc-view.jpeg",
    href: "/trekking/everest-base-camp",
    cta: "Explore Trek",
  },
  footer: {
    label: "View All Treks",
    href: "/trekking",
  },
};
