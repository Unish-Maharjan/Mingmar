import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative isolate flex min-h-dvh items-center overflow-hidden bg-[#1C1C1C] text-white">
        <Image
          alt=""
          className="object-cover object-center"
          fill
          preload
          sizes="100vw"
          src="/images/mingmar.jpg"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#1C1C1C]/75 via-[#1C1C1C]/40 to-[#1C1C1C]/10"
        />
        <div className="relative mx-auto w-full max-w-[1460px] translate-y-40 px-5 py-28 sm:px-8 lg:px-16">
          <h1 className="max-w-4xl mx-auto text-center font-oswald text-5xl font-semibold leading-[0.98] sm:text-7xl lg:text-7xl">
            <span className="block">My Mountains.</span>
            <span className="block text-primary">My Journey.</span>
          </h1>
          <p className="mt-6 text-lg text-center text-white/90 sm:text-xl">
            A life shaped by the Himalayas.
          </p>
        </div>
    </section>
  );
}
