export type ActivityCategory = "air-thrill" | "water" | "wildlife";
export type ActivityFilter = "all" | ActivityCategory;

export interface ActivityItem {
  id: string;
  title: string;
  location: string;
  image: string;
  imageAlt: string;
  duration: string;
  season: string;
  highlight: string;
  description: string;
  category: ActivityCategory;
  categoryLabel: string;
  badge?: string;
}

export const activityItems: ActivityItem[] = [
  {
    id: "paragliding",
    title: "Paragliding",
    location: "Pokhara",
    image: "/adventure/para.jpg",
    imageAlt: "Paraglider soaring above Pokhara valley and Phewa Lake.",
    duration: "2–3 Hours",
    season: "Sep – May",
    highlight: "Tandem flight from Sarangkot",
    description:
      "Soar above Phewa Lake with panoramic views of the Annapurna range and Machapuchare alongside certified tandem pilots.",
    category: "air-thrill",
    categoryLabel: "Air & Thrill",
    badge: "Popular",
  },
  {
    id: "bungee-jumping",
    title: "Bungee Jumping",
    location: "Bhote Koshi",
    image: "/adventure/bungee-jumping.webp",
    imageAlt: "Bungee jumper leaping into a deep Himalayan river gorge.",
    duration: "Full Day",
    season: "Year-round",
    highlight: "160m Himalayan gorge drop",
    description:
      "Leap from a suspension bridge high above the Bhote Koshi river gorge in one of Nepal's most thrilling free-fall experiences.",
    category: "air-thrill",
    categoryLabel: "Air & Thrill",
    badge: "Popular",
  },
  {
    id: "white-water-rafting",
    title: "White Water Rafting",
    location: "Trishuli River",
    image: "/adventure/rafting.webp",
    imageAlt: "Rafters navigating white-water rapids on a Himalayan river.",
    duration: "1–2 Days",
    season: "Sep – Dec, Mar – Jun",
    highlight: "Grade III–IV river rapids",
    description:
      "Navigate glacier-fed rapids through scenic river canyons with experienced river guides and complete safety gear.",
    category: "water",
    categoryLabel: "Water",
  },
  {
    id: "jungle-safari",
    title: "Jungle Safari",
    location: "Chitwan National Park",
    image: "/adventure/jungle.webp",
    imageAlt: "Guided wildlife safari in the lush lowlands of Chitwan National Park.",
    duration: "2–3 Days",
    season: "Oct – Apr",
    highlight: "Jeep & canoe wildlife tour",
    description:
      "Explore UNESCO-listed subtropical forests in search of one-horned rhinos, Bengal tigers, and diverse birdlife.",
    category: "wildlife",
    categoryLabel: "Wildlife",
  },
];
