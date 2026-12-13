import { activityItems } from "@/components/activities/activityPackages";
import { expeditionPackages } from "@/components/expeditions/expeditionPackages";
import { trekkingPackages } from "@/components/trekking/trekkingPackages";

export type AdventureId = "trekking" | "expeditions" | "activities";

export interface DestinationPackageLink {
  label: string;
  location: string;
  duration?: string;
  href: string;
}

export interface DestinationAdventure {
  id: AdventureId;
  label: string;
  href: string;
  packages: DestinationPackageLink[];
  viewAllLabel: string;
}

function packageAnchor(path: string, href: string) {
  const segments = href.split("/").filter(Boolean);
  const slug = segments[segments.length - 1];
  return `${path}#${slug}`;
}

export const nepalAdventures: DestinationAdventure[] = [
  {
    id: "trekking",
    label: "Trekking",
    href: "/trekking",
    packages: trekkingPackages.map((trek) => ({
      label: trek.title,
      location: trek.location,
      duration: trek.duration,
      href: packageAnchor("/trekking", trek.href),
    })),
    viewAllLabel: "View all trekking packages",
  },
  {
    id: "expeditions",
    label: "Expedition",
    href: "/expeditions",
    packages: expeditionPackages.map((expedition) => ({
      label: expedition.title,
      location: expedition.location,
      duration: expedition.duration,
      href: packageAnchor("/expeditions", expedition.href),
    })),
    viewAllLabel: "View all expeditions",
  },
  {
    id: "activities",
    label: "Other Activities",
    href: "/activities",
    packages: activityItems.map((activity) => ({
      label: activity.title,
      location: activity.location,
      duration: activity.duration,
      href: `/activities#${activity.id}`,
    })),
    viewAllLabel: "View all activities",
  },
];
