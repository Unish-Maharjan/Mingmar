import HeaderShell from "./HeaderShell";
import Image from "next/image";
import Link from "next/link";
import { Menu } from "lucide-react";
import NavigationLinks from "./NavigationLinks";

export default function Header() {
  return (
    <HeaderShell>
      <Link
        aria-label="Deutsch Mingmar home"
        className="flex h-12 w-20 shrink-0 items-center justify-center rounded-full px-2 sm:w-24"
        href="/"
      >
        <Image
          alt=""
          className="h-12 w-full object-contain"
          height={334}
          src="/mingmar%20images/icon.png"
          width={385}
        />
      </Link>

      <nav
        aria-label="Main navigation"
        className="hidden flex-1  justify-center lg:flex"
      >
        <NavigationLinks />
      </nav>

      <div className="flex shrink-0 items-center gap-2">
        <Link
          className="inline-flex h-9 items-center gap-2 rounded-full bg-primary px-3 text-xs font-semibold text-[#1A1A1A] transition-colors hover:bg-[#E5AD00] sm:px-4"
          href="/contact"
        >
          <span className="sm:hidden">Plan trip</span>
          <span className="hidden sm:inline">Plan your trip</span>
        </Link>

        <details className="relative lg:hidden">
          <summary
            aria-label="Toggle navigation menu"
            className="flex h-9 w-9 cursor-pointer list-none items-center justify-center rounded-full bg-white text-[#1A1A1A]"
          >
            <span aria-hidden="true">
              <Menu size={18} strokeWidth={1.5} />
            </span>
          </summary>
          <nav
            aria-label="Mobile navigation"
            className="absolute right-0 top-full z-10 mt-3 max-h-[calc(100dvh-6rem)] w-72 overflow-y-auto rounded-2xl border border-[#E5E5E5] bg-white p-4 shadow-md"
          >
            <NavigationLinks mobile />
          </nav>
        </details>
      </div>
    </HeaderShell>
  );
}