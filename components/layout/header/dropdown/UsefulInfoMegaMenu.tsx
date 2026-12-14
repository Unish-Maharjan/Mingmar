import Link from "next/link";
import NavigationMegaMenu from "../NavigationMegaMenu";

export const usefulInfoItems = [
  "How to Book your Trekking",
  "Nepal at a Glance",
  "Nepal Visa Information",
  "Recommended Medical Kits",
  "Travel Insurance",
];

export function UsefulInfoList() {
  return (
    <ul className="scrollbar-hidden max-h-[calc(100dvh-7rem)] overflow-y-auto">
      {usefulInfoItems.map((item) => (
        <li
          className="cursor-pointer border-b border-[#1C1C1C]/10 bg-[#FFF8E6] transition-colors last:border-b-0 hover:bg-primary"
          key={item}
        >
          {item === "Nepal at a Glance" ? (
            <Link
              className="block px-4 py-3 text-sm text-[#1C1C1C] sm:text-base"
              href="/nepal-at-a-glance"
            >
              {item}
            </Link>
          ) : item === "Nepal Visa Information" ? (
            <Link
              className="block px-4 py-3 text-sm text-[#1C1C1C] sm:text-base"
              href="/nepal-visa-information"
            >
              {item}
            </Link>
          ) : item === "Nepal Visa Information" ? (
            <Link
              className="block px-4 py-3 text-sm text-[#1C1C1C] sm:text-base"
              href="/nepal-visa-information"
            >
              {item}
            </Link>
          ) : item === "How to Book your Trekking" ? (
            <Link
              className="block px-4 py-3 text-sm text-[#1C1C1C] sm:text-base"
              href="/how-to-book-your-trekking"
            >
              {item}
            </Link>
          ) : item === "Recommended Medical Kits" ? (
            <Link
              className="block px-4 py-3 text-sm text-[#1C1C1C] sm:text-base"
              href="/recommended-medical-kits"
            >
              {item}
            </Link>
          ) : item === "Travel Insurance" ? (
            <Link
              className="block px-4 py-3 text-sm text-[#1C1C1C] sm:text-base"
              href="/travel-insurance"
            >
              {item}
            </Link>
          ) : (
            <span className="block px-4 py-3 text-sm text-[#1C1C1C] sm:text-base">
              {item}
            </span>
          )}
        </li>
      ))}
    </ul>
  );
}

export default function UsefulInfoMegaMenu() {
  return (
    <NavigationMegaMenu
      content={<UsefulInfoList />}
      href="/contact"
      id="useful-info"
      label="Useful Info"
      panelClassName="w-[min(24rem,calc(100vw-2rem))] overflow-hidden border-0 p-0"
      panelPosition="right"
    />
  );
}
