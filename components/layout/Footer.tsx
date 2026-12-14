import Image from "next/image";
import Link from "next/link";


const menuLinks = [
  { label: "Home", href: "/" },
  { label: "Trekking", href: "/trekking" },
  { label: "Expeditions", href: "/#expeditions" },
  { label: "Activities", href: "/activities" },
];

const memberLogos = [
  { src: "/logo/ministry.webp", alt: "Government of Nepal" },
  { src: "/logo/ntb.jpg", alt: "Nepal Tourism Board" },
  { src: "/logo/images.webp", alt: "Trekking Agencies’ Association of Nepal" },
  { src: "/logo/image.webp", alt: "Nepal Mountaineering Association" },
];


export default function Footer() {
  return (
    <footer className="bg-[#FFF8E6]">
      <div className="relative isolate min-h-dvh overflow-hidden bg-[#1C1C1C]">
        <Image
          alt=""
          className="z-0 object-cover"
          fill
          sizes="100vw"
          src="/images/footer.png"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 z-10 bg-gradient-to-b from-[#1C1C1C]/35 via-[#1C1C1C]/10 to-[#1C1C1C]/85"
        />
        <div className="relative z-20 mx-auto flex min-h-[420px] max-w-7xl flex-col items-center justify-between gap-8 px-5 py-8 sm:gap-0 sm:px-8 sm:py-10 lg:px-16">
          <p className="text-base font-semibold uppercase tracking-[0.18em] max-w-md text-center text-primary">
            Find your path. Feel the mountains. Live the adventure.
          </p>
          <div className="flex flex-col items-center gap-4 border-t border-white/30 pt-5 text-center text-xs text-white sm:flex-row sm:gap-6 lg:translate-y-80">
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
        <div className="relative z-20 flex flex-col items-center gap-6 px-5 pb-8 sm:static sm:p-0">
          <section
            aria-label="Memberships and associations"
            className="text-center text-white sm:absolute sm:bottom-6 sm:left-8 sm:z-20 sm:text-left lg:left-16"
          >
            <h2 className="mb-2 text-sm font-semibold">Associate &amp; Member of</h2>
            <ul className="flex flex-wrap justify-center gap-2 sm:justify-start">
              {memberLogos.map((logo) => (
                <li className="relative h-10 w-10 bg-white p-1 sm:h-12 sm:w-12" key={logo.src}>
                  <Image
                    alt={logo.alt}
                    className="object-contain"
                    fill
                    sizes="(max-width: 639px) 40px, 48px"
                    src={logo.src}
                  />
                </li>
              ))}
            </ul>
          </section>
          <div className="flex items-center gap-2 text-xs text-white sm:absolute sm:bottom-6 sm:right-8 sm:z-20 lg:right-16">
            <span>Design &amp; Developed by</span>
            <Image
              alt="WebX"
              height={23}
              src="/logo/webx-logo.svg"
              width={74}
            />
          </div>
        </div>
      </div>
    </footer>
  );
}
