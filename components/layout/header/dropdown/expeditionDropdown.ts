import { NavigationDropdownData } from "../NavigationMegaMenu";

export const expeditionDropdown: NavigationDropdownData = {
  heading: "Our Expeditions",
  columns: [
    {
      title: "Peak Expeditions",
      links: [
        { label: "Everest Expedition", href: "/#everest-expedition" },
        { label: "Kanchenjunga Expedition", href: "/#kanchenjunga-expedition" },
      ],
    },
    {
      title: "Climbing Adventures",
      links: [
        {
          label: "Himalayan Peak Climbing",
          href: "/#himalayan-peak-climbing",
        },
      ],
    },
  ],
  featured: {
    label: "Featured Expedition",
    title: "Everest Expedition",
    description:
      "Explore high-altitude journeys across Nepal's Himalayan regions.",
    region: "Everest Region",
    image: "/mingmar%20images/everest-1.jpeg",
    href: "/#everest-expedition",
    cta: "Explore Expedition",
  },
  footer: {
    label: "View All Expeditions",
    href: "/#expeditions",
  },
};
