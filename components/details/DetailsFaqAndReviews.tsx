"use client";

import { useState } from "react";
import { ChevronDown, Star } from "lucide-react";
import { FAQ_ITEMS, REVIEWS, type FaqItem, type ReviewItem } from "./everestData";

function QuoteIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 28 24"
      className="h-6 w-7 shrink-0 fill-primary"
    >
      <path d="M0 24V12.6L4.6 0H11L7.8 12.6H11V24H0ZM16.5 24V12.6L21.1 0H27.5L24.3 12.6H27.5V24H16.5Z" />
    </svg>
  );
}

export default function DetailsFaqAndReviews({
  faqs = FAQ_ITEMS,
  reviews = REVIEWS,
  rating = { average: 4.9, count: 128 },
  video = {
    src: "https://www.youtube-nocookie.com/embed/wH1a5Tihjic",
    title: "Everest Base Camp trek video",
  },
}: {
  faqs?: FaqItem[];
  reviews?: ReviewItem[];
  rating?: { average: number; count: number };
  video?: { src: string; title: string } | null;
}) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <>
      {/* FAQs */}
      {faqs.length > 0 && (
      <section id="faq" className="scroll-mt-24">
        <h2 className="mb-8 font-sans text-3xl font-bold tracking-tight text-[#1C1C1C] sm:text-4xl">
          Frequently Asked Questions
        </h2>
        <div className="space-y-3">
          {faqs.map((faq, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div
                key={faq.question}
                className="overflow-hidden border-b border-slate-300/80"
              >
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                >
                  <span className="font-sans text-base font-normal text-black sm:text-lg">
                    {faq.question}
                  </span>
                  <ChevronDown
                    aria-hidden="true"
                    className={`h-4 w-4 shrink-0 text-[#1C1C1C] transition-transform duration-200 ${
                      isOpen ? "rotate-180 text-[#C6A76B]" : ""
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="border-t border-slate-100 px-5 pt-3 pb-4">
                    <p className="font-sans text-base leading-relaxed text-slate-600 sm:text-lg">
                      {faq.answer}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
      )}

      {/* Traveler Reviews */}
      {/* {reviews.length > 0 && (
      <section id="reviews" className="scroll-mt-24">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="font-sans text-3xl font-bold tracking-tight text-[#1C1C1C] sm:text-4xl">
              Traveler Reviews
            </h2>
          </div>
          <p className="flex items-center gap-1.5 font-sans text-sm text-slate-500">
            <Star
              aria-hidden="true"
              className="h-4 w-4 fill-[#fdbe01] text-[#fdbe01]"
            />
            <span className="font-semibold text-[#1C1C1C]">{rating.average.toFixed(1)} out of 5</span>
            <span>from {rating.count} reviews</span>
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {reviews.map((review) => (
            <article
              key={review.id}
              className="relative flex h-full min-h-[340px] flex-col justify-between overflow-hidden rounded-[4px] border border-black/[0.04] bg-[#f4f4f2] p-7 sm:p-8"
            >
              <div>
                <QuoteIcon />
                <p className="mt-6 font-sans text-base leading-relaxed text-slate-600 sm:text-lg">
                  {review.comment}
                </p>
              </div>

              <footer className="mt-8 pt-2">
                <p className="font-sans text-base font-semibold text-[#1C1C1C]">
                  {review.author}
                </p>
                <p className="mt-1 font-sans text-xs text-[#7c7c7c]">
                  {review.origin} • {review.date}
                </p>
              </footer>
            </article>
          ))}
        </div>
      </section>
      )} */}
    </>
  );
}
