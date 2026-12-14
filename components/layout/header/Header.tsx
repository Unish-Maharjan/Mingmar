import HeaderShell from "./HeaderShell";
import Image from "next/image";
import Link from "next/link";
import { Menu } from "lucide-react";
import Button from "@/components/ui/Button";
import NavigationLinks from "./NavigationLinks";

export default function Header() {
  return (
    <HeaderShell>
      <Link
        aria-label="Deutsch Mingmar home"
        className="flex shrink-0 items-center"
        href="/"
      >
        <Image
          alt=""
          className="h-8 w-auto sm:h-8"
          height={100}
          priority
          src="/logo/header-trimmed-1.webp"
          width={522}
        />
      </Link>

      <nav
        aria-label="Main navigation"
        className="hidden flex-1  justify-center lg:flex"
      >
        <NavigationLinks />
      </nav>

      <div className="flex shrink-0 items-center gap-2">
        <Button
          className="max-lg:hidden h-9 gap-2 px-3 py-0 text-xs hover:bg-[#E5AD00] sm:px-4"
          href="/customize-trip"
        >
          Plan your trip
        </Button>

        <details className="relative lg:hidden">
          <summary
            aria-label="Toggle navigation menu"
            className="flex h-9 w-9 cursor-pointer list-none items-center justify-center rounded-full bg-[#FFF8E6] text-[#1C1C1C]"
          >
            <span aria-hidden="true">
              <Menu size={18} strokeWidth={1.5} />
            </span>
          </summary>
          <nav
            aria-label="Mobile navigation"
            className="absolute right-0 top-full z-10 mt-3 max-h-[calc(100dvh-6rem)] w-72 overflow-y-auto rounded-2xl border border-[#E5E5E5] bg-[#FFF8E6] p-4 shadow-md"
          >
            <NavigationLinks mobile />
            <Button
              className="mt-4 w-full py-2.5 text-xs"
              href="/customize-trip"
            >
              Plan your trip
            </Button>
          </nav>
        </details>
      </div>
    </HeaderShell>
  );
}
