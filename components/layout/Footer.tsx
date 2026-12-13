import Image from "next/image";
import Link from "next/link";


const menuLinks = [
  { label: "Home", href: "/" },
  { label: "Trekking", href: "/trekking" },
  { label: "Expeditions", href: "/#expeditions" },
  { label: "Activities", href: "/activities" },
];


export default function Footer() {
  return (
    <footer className="bg-white">
      <div className="relative isolate min-h-dvh overflow-hidden bg-[#1A1A1A]">
        <Image
          alt=""
          className="z-0 object-cover"
          fill
          sizes="100vw"
          src="/images/footer.png"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 z-10 bg-gradient-to-b from-[#1A1A1A]/35 via-[#1A1A1A]/10 to-[#1A1A1A]/85"
        />
        <div className="relative z-20 mx-auto flex min-h-[420px] max-w-7xl flex-col items-center justify-between px-5 py-8 sm:px-8 sm:py-10 lg:px-16">
          <p className="text-base font-semibold uppercase tracking-[0.18em] max-w-md text-center text-primary">
            Find your path. Feel the mountains. Live the adventure.
          </p>
          <div className="flex flex-col translate-y-80 items-center gap-4 border-t border-white/30 pt-5 text-center text-xs text-white sm:flex-row sm:gap-6">
            <p>© {new Date().getFullYear()} Deutsch Mingmar. All rights reserved.</p>
            <span aria-hidden="true" className="hidden h-4 border-l border-white/50 sm:block" />
            <nav aria-label="Footer">
              <ul className="flex flex-wrap justify-center gap-x-5 gap-y-2">
                {menuLinks.map(({ label, href }) => (
                  <li key={label}>
                    <Link className="hover:text-primary" href={href}>
                      {label}
                    </Link>
                  </li>
                ))} 
              </ul>
            </nav>
          </div>
        </div>
      </div>
    </footer>
  );
}
