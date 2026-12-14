import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Button from "../ui/Button";

const articles = [
  {
    category: "Trekking",
    title: "A closer look at life on the Himalayan trails",
    description:
      "Meet the mountain landscapes, villages, and everyday moments that make a trek through Nepal memorable.",
    image: "/mingmar%20images/trekking.jpeg",
    imageAlt: "A trekker standing above the clouds in the Himalayas",
    href: "/blog/discovering-kathmandu-valley",
  },
  {
    category: "Culture",
    title: "Discovering Kathmandu Valley",
    description:
      "Explore the temples, courtyards, and living traditions that make Nepal’s capital valley so distinctive.",
    image: "/mingmar%20images/swayambhu.jpeg",
    imageAlt: "Swayambhunath stupa and temple architecture in Kathmandu",
    href: "/blog/discovering-kathmandu-valley",
  },
  {
    category: "Destinations",
    title: "Finding your way to Namche Bazaar",
    description:
      "A mountain town in the Everest region offers a memorable stop along the trail and a window into local life.",
    image: "/mingmar%20images/namche-bazar.webp",
    imageAlt: "Namche Bazaar village beneath Himalayan peaks",
    href: "/blog/discovering-kathmandu-valley",
  },
  {
    category: "Trekking guide",
    title: "Preparing for a high mountain trek",
    description:
      "Thoughtful preparation, a steady pace, and time to acclimatize help make a Himalayan journey more comfortable.",
    image: "/mingmar%20images/peak.jpeg",
    imageAlt: "A snow-covered Himalayan mountain peak",
    href: "/blog/discovering-kathmandu-valley",
  },
];

export default function Blog() {
  return (
    <section aria-labelledby="travel-blog-heading" className="bg-[#FFF8E6] py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-[1460px] px-5 sm:px-8 lg:px-16">
        <h2 className="mb-8 text-3xl font-bold text-[#1C1C1C] sm:mb-10 text-center sm:text-5xl" id="travel-blog-heading">
          Travel Blog
        </h2>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {articles.map((article) => (
            <article className="flex h-full flex-col rounded-xl border border-[#E5E5E5] bg-white p-3 sm:p-4" key={article.title}>
              <div className="relative aspect-[4/3] overflow-hidden rounded-md bg-[#FFF8E6]">
                <Image
                  alt={article.imageAlt}
                  className="object-cover"
                  fill
                  sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 25vw"
                  src={article.image}
                />
              </div>
              {/* <p className="mt-4 text-sm font-medium text-primary">{article.category}</p> */}
              <h3 className="mt-7 text-lg font-semibold leading-snug text-[#1C1C1C]">
                {article.title}
              </h3>
              <p className="mt-3 flex-1 text-sm leading-6 text-[#666666]">
                {article.description}
              </p>
              <Button variant="primary" className="mt-5 self-start px-6 py-3 text-sm" href={article.href}>
                Read more
              </Button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
