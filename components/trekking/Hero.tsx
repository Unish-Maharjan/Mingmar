import Image from "next/image";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative isolate flex min-h-[110dvh] items-center overflow-hidden bg-[#1A1A1A] text-white">
      <Image
        alt="Himalayan peaks glowing in the last light of sunset"
        className="object-cover object-center"
        fetchPriority="high"
        fill
        sizes="100vw"
        src="/images/trekking-hero.jpg"
      />
      <div aria-hidden="true" className="absolute inset-0 bg-[#1A1A1A]/35" />

      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-20 w-full sm:h-24"
        preserveAspectRatio="none"
        viewBox="0 0 1440 120"
      >
        <path
          d="M0 76 C42 72 76 83 115 85 C153 87 166 75 206 81 C247 87 266 94 306 88 C347 82 369 73 410 80 C455 88 475 91 515 69 C548 50 563 31 592 37 C622 43 640 65 674 69 C708 73 729 55 757 55 C789 55 812 77 844 82 C881 87 898 70 934 70 C969 70 987 91 1024 96 C1059 101 1082 83 1116 86 C1152 89 1174 103 1210 93 C1244 84 1266 73 1300 80 C1342 88 1386 76 1440 74 L1440 120 L0 120 Z"
          fill="white"
        />
      </svg>

      <div className="relative flex flex-col items-center translate-y-40 mx-auto w-full max-w-[1460px] px-5 py-20
       sm:px-8 lg:px-16">
        <h1 className="max-w-2xl text-4xl font-bold leading-tight text-center sm:text-5xl lg:text-6xl">
          <span className="block">Explore the</span>
          <span className="block">Himalaya</span>
        </h1>
        <Link
          className="mt-8 inline-flex bg-primary rounded-full px-6 py-3 text-sm font-semibold 
          text-[#1A1A1A] transition-colors hover:bg-white"
          href="/contact"
        >
          Plan your trip
        </Link>
      </div>
    </section>
  );
}
