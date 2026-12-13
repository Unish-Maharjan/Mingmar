"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, ChevronDown } from "lucide-react";
import DestinationsMegaMenu from "./dropdown/DestinationsMegaMenu";
import { nepalAdventures } from "./dropdown/destinationsMenuData";

const links = [
  { label: "Home", href: "/" },
  { label: "Destinations", href: "/trekking" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

const desktopNavPill =
  "relative py-2 text-sm text-white transition-colors hover:text-primary after:absolute after:bottom-0 after:left-1/2 after:h-1 after:w-5 after:-translate-x-1/2 after:origin-center after:rounded-full after:bg-primary after:transition-[transform,opacity] after:duration-200";

export default function NavigationLinks({
  mobile = false,
}: {
  mobile?: boolean;
}) {
  const pathname = usePathname();

  return (
    <ul
      className={
        mobile ? "flex flex-col gap-2" : "flex items-center gap-4 xl:gap-6"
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

        const isActive = href === "/" ? pathname === "/" : pathname.startsWith(href);

        return (
          <li key={label}>
            <Link
              aria-current={isActive ? "page" : undefined}
              className={
                mobile
                  ? `block py-2 text-sm ${
                      isActive
                        ? "font-semibold text-[#1A1A1A]"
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
          className="flex cursor-pointer list-none items-center justify-between py-2 text-sm text-[#1A1A1A]"
        >
          Destinations
          <ChevronDown aria-hidden="true" size={16} strokeWidth={1.5} />
        </summary>
        <div className="mt-2 rounded-xl border border-[#E5E5E5] bg-white p-3">
          <details>
            <summary className="cursor-pointer list-none py-2 text-sm font-semibold text-[#1A1A1A]">
              Nepal
            </summary>
            <div className="pl-3">
              {nepalAdventures.map((adventure) => (
                <details className="py-1" key={adventure.id}>
                  <summary className="cursor-pointer list-none py-2 text-sm text-[#1A1A1A]">
                    {adventure.label}
                  </summary>
                  <ul className="flex flex-col gap-2 border-l border-[#E5E5E5] pl-3">
                    {adventure.packages.map((item) => (
                      <li key={item.href}>
                        <Link
                          className="block py-1 text-sm text-[#1A1A1A]"
                          href={item.href}
                        >
                          {item.label}
                          <span className="ml-2 text-xs text-[#666666]">
                            {item.duration ?? item.location}
                          </span>
                        </Link>
                      </li>
                    ))}
                    <li>
                      <Link
                        className="inline-flex items-center gap-2 py-2 text-xs font-semibold text-[#1A1A1A]"
                        href={adventure.href}
                      >
                        {adventure.viewAllLabel}
                        <ArrowRight aria-hidden="true" size={14} />
                      </Link>
                    </li>
                  </ul>
                </details>
              ))}
            </div>
          </details>
        </div>
      </details>
    </li>
  );
}