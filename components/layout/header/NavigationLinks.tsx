"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, ChevronDown } from "lucide-react";
import DestinationsMegaMenu from "./dropdown/DestinationsMegaMenu";
import UsefulInfoMegaMenu, { UsefulInfoList } from "./dropdown/UsefulInfoMegaMenu";
import { nepalAdventures } from "./dropdown/destinationsMenuData";

const links = [
  { label: "Home", href: "/" },
  { label: "Destinations", href: "/trekking" },
  { label: "About Us", href: "/about" },
  { label: "Contact", href: "/contact" },
  { label: "Useful Info", href: "/contact" },
];

const desktopNavPill =
  "relative py-2 text-sm text-white transition-colors hover:text-primary group-data-[scrolled=true]:text-[#1C1C1C] group-data-[scrolled=true]:hover:text-primary after:absolute after:bottom-0 after:left-1/2 after:h-1 after:w-5 after:-translate-x-1/2 after:origin-center after:rounded-full after:bg-primary after:transition-[transform,opacity] after:duration-200";

export default function NavigationLinks({
  mobile = false,
}: {
  mobile?: boolean;
}) {
  const pathname = usePathname();

  return (
    <ul
      className={
        mobile
          ? "flex flex-col gap-2 font-[family-name:var(--font-inter)]"
          : "flex items-center gap-7 font-[family-name:var(--font-inter)] xl:gap-10"
      }
    >
      {links.map(({ label, href }) => {
        if (label === "Destinations") {
          return mobile ? (
            <MobileDestinationsDropdown key={label} />
          ) : (
            <DestinationsMegaMenu key={label} />
          );
        }

        if (label === "Useful Info") {
          return mobile ? (
            <MobileUsefulInfoDropdown key={label} />
          ) : (
            <UsefulInfoMegaMenu key={label} />
          );
        }

        const isActive = href === "/" ? pathname === "/" : pathname.startsWith(href);

        return (
          <li key={label}>
            <Link
              aria-current={isActive ? "page" : undefined}
              className={
                mobile
                  ? `block py-2 text-sm ${
                      isActive
                        ? "font-semibold text-[#1C1C1C]"
                        : "text-[#666666]"
                    }`
                  : `${desktopNavPill} ${
                      isActive
                        ? "font-semibold after:scale-x-100 after:opacity-100"
                        : "after:scale-x-0 after:opacity-0 hover:after:scale-x-100 hover:after:opacity-100"
                    }`
              }
              href={href}
            >
              {label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

function MobileDestinationsDropdown() {
  return (
    <li>
      <details>
        <summary
          aria-label="Toggle destinations submenu"
          className="flex cursor-pointer list-none items-center justify-between py-2 text-sm text-[#1C1C1C]"
        >
          Destinations
          <ChevronDown aria-hidden="true" size={16} strokeWidth={1.5} />
        </summary>
        <div className="mt-2 rounded-xl border border-[#E5E5E5] bg-[#FFF8E6] p-3">
          <details>
            <summary className="cursor-pointer list-none py-2 text-sm font-semibold text-[#1C1C1C]">
              Nepal
            </summary>
            <div className="flex flex-col pl-3">
              {nepalAdventures.map((adventure) => (
                <Link
                  className="py-2 text-sm text-[#1C1C1C] hover:text-primary"
                  href={adventure.href}
                  key={adventure.id}
                >
                  {adventure.label}
                </Link>
              ))}
            </div>
          </details>
        </div>
      </details>
    </li>
  );
}

function MobileUsefulInfoDropdown() {
  return (
    <li>
      <details>
        <summary className="flex cursor-pointer list-none items-center justify-between py-2 text-sm text-[#1C1C1C]">
          Useful Info
          <ChevronDown aria-hidden="true" size={16} strokeWidth={1.5} />
        </summary>
        <div className="mt-2 overflow-hidden rounded-xl border border-[#E5E5E5]">
          <UsefulInfoList />
        </div>
      </details>
    </li>
  );
}
