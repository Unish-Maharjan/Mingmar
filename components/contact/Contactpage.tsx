import Image from "next/image";
import Link from "next/link";
import { Compass, Mountain, Users } from "lucide-react";
import ContactForm from "./Contactform";

const inquiryNotes = [
  { icon: Compass, title: "Trekking", detail: "Routes, itineraries, and travel dates" },
  { icon: Mountain, title: "Expeditions", detail: "Peak climbing and high-altitude trips" },
  { icon: Users, title: "Custom trips", detail: "A journey planned around your group" },
];

export default function ContactPage() {
  return (
    <main className="pt-16 lg:grid lg:h-dvh lg:grid-cols-2 lg:overflow-hidden">
      <section className="relative isolate flex min-h-[55svh] items-center overflow-hidden bg-[#1C1C1C] text-white lg:h-full lg:min-h-0 lg:[clip-path:polygon(0_0,100%_0,88%_100%,0_100%)]">
        <Image
          alt="Himalayan peaks at sunset"
          className="object-cover object-center"
          fill
          preload
          sizes="(max-width: 1023px) 100vw, 55vw"
          src="/images/hero.webp"
        />
        <div aria-hidden="true" className="absolute inset-0 bg-[#1C1C1C]/45" />

        <div className="relative z-10 mx-auto w-full max-w-2xl px-5 pb-12 pt-20 sm:px-8 lg:px-12 lg:py-8 xl:px-16">
          {/* <nav aria-label="Breadcrumb" className="mb-8">
            <ol className="flex items-center gap-2 text-sm text-white/80">
              <li>
                <Link className="hover:text-white" href="/">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-white">
                Contact us
              </li>
            </ol>
          </nav> */}

          <h1 className="text-5xl font-bold uppercase sm:text-6xl lg:text-7xl">
            Contact <span className="text-primary">us</span>
          </h1>
          <p className="mt-6 max-w-lg text-base leading-7 text-white/90 sm:text-lg sm:leading-8">
            Have a question or ready to plan your next adventure? We’d love to
            hear what you have in mind.
          </p>
        </div>
      </section>

      <section
        aria-labelledby="contact-heading"
        className="bg-[#FFF8E6] px-5 py-12 sm:px-8 sm:py-16 lg:-ml-[6vw] lg:flex lg:h-full lg:items-center lg:overflow-y-auto lg:py-8 lg:pl-[calc(3rem+6vw)] lg:pr-12 xl:pl-[calc(4rem+6vw)] xl:pr-16"
      >
        <div className="mx-auto w-full max-w-2xl">
          <h2
            className="text-3xl font-semibold leading-tight text-[#1C1C1C] sm:text-4xl"
            id="contact-heading"
          >
            Send us a message
          </h2>
          <p className="mt-4 max-w-xl text-sm text-[#666666] sm:text-base">
            Interested in booking a trek, have a question, or need more
            information? Fill out the form and tell us how we can help.
          </p>

          <ContactForm />
        </div>
      </section>
    </main>
  );
}