import NavigationMegaMenu from "../NavigationMegaMenu";

export const usefulInfoItems = [
  "Equipment checklist",
  "How to Book your Trekking",
  "Is Nepal Safe to Travel",
  "Nepal at a Glance",
  "Nepal Visa Information",
  "Recommended Medical Kits",
  "Travel Insurance",
];

export function UsefulInfoList() {
  return (
    <ul className="scrollbar-hidden max-h-[calc(100dvh-7rem)] overflow-y-auto">
      {usefulInfoItems.map((item, index) => (
        <li
          className={`cursor-pointer border-b border-[#1C1C1C]/10 transition-colors last:border-b-0 hover:bg-primary
          key={item}`}
        >
          <span className="block px-4 py-3 text-sm text-[#1C1C1C] sm:text-base">
            {item}
          </span>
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
