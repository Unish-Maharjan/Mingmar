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
    <ul className="scrollbar-hidden max-h-[calc(100dvh-7rem)] space-y-0.5 overflow-y-auto p-2">
      {usefulInfoItems.map((item) => {
        const href =
          item === "Nepal at a Glance"
            ? "/nepal-at-a-glance"
            : item === "Nepal Visa Information"
              ? "/nepal-visa-information"
              : item === "How to Book your Trekking"
                ? "/how-to-book-your-trekking"
                : item === "Recommended Medical Kits"
                  ? "/recommended-medical-kits"
                  : item === "Travel Insurance"
                    ? "/travel-insurance"
                    : null;

        return (
          <li key={item}>
            {href ? (
              <Link
                className="block rounded-lg px-3.5 py-2.5 text-sm font-medium text-[#1C1C1C] transition-colors hover:bg-primary"
                href={href}
              >
                {item}
              </Link>
            ) : (
              <span className="block rounded-lg px-3.5 py-2.5 text-sm text-[#666666] transition-colors hover:bg-[#1C1C1C]/5 hover:text-[#1C1C1C]">
                {item}
              </span>
            )}
          </li>
        );
      })}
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
      panelClassName="w-[min(22rem,calc(100vw-2rem))] overflow-hidden rounded-2xl border border-[#E5E5E5] bg-[#FFF8E6] p-0 shadow-lg"
      panelPosition="right"
    />
  );
}
