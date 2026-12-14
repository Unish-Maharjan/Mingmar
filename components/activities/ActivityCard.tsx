import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Calendar, Clock, MapPin } from "lucide-react";
import type { ActivityItem } from "./activityPackages";

export default function ActivityCard({
  id,
  title,
  location,
  image,
  imageAlt,
  duration,
  season,
  highlight,
  description,
  categoryLabel,
  badge,
}: ActivityItem) {
  return (
    <article
      className="flex scroll-mt-24 flex-col rounded-3xl border border-[#E5E5E5] bg-[#FFF8E6] p-3 shadow-md sm:p-4"
      id={id}
    >
      <div className="relative aspect-[1.18/1] overflow-hidden rounded-2xl bg-[#FFF8E6]">
        <Image
          alt={imageAlt}
          className="object-cover"
          fill
          sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw"
          src={image}
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#1C1C1C]/90 via-[#1C1C1C]/15 to-transparent"
        />

        <div className="absolute right-3 top-3 flex items-center gap-2">
          <span className="rounded-full bg-[#1C1C1C]/75 px-3 py-1.5 text-xs font-medium text-white">
            {categoryLabel}
          </span>
          {badge && (
            <span className="rounded-full bg-[#FFF8E6] px-3 py-1.5 text-xs font-medium text-[#1C1C1C]">
              {badge}
            </span>
          )}
        </div>

        <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4 sm:p-5">
          <div className="min-w-0 text-white">
            <h3 className="text-base font-semibold leading-5 sm:text-lg">
              {title}
            </h3>
            <p className="mt-1 flex items-center gap-1 text-xs text-white/85 sm:text-sm">
              <MapPin aria-hidden="true" size={14} strokeWidth={1.75} />
              {location}
            </p>
          </div>
          <Link
            className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#FFF8E6] px-4 py-2.5 text-xs font-semibold text-[#1C1C1C] hover:bg-[#FFF8E6] sm:px-5 sm:text-sm"
            href="/contact"
          >
            Inquire
            <ArrowUpRight aria-hidden="true" size={16} strokeWidth={1.75} />
          </Link>
        </div>
      </div>

      <div className="mt-4 flex flex-1 flex-col justify-between gap-4 px-1 pb-1">
        <dl className="grid grid-cols-2 gap-3 border-t border-[#E5E5E5] pt-3">
          <div className="flex items-start gap-2">
            <Clock
              aria-hidden="true"
              className="mt-0.5 shrink-0 text-[#666666]"
              size={15}
              strokeWidth={1.75}
            />
            <div>
              <dt className="text-xs text-[#666666]">Duration</dt>
              <dd className="text-xs font-semibold text-[#1C1C1C] sm:text-sm">
                {duration}
              </dd>
            </div>
          </div>

          <div className="flex items-start gap-2">
            <Calendar
              aria-hidden="true"
              className="mt-0.5 shrink-0 text-[#666666]"
              size={15}
              strokeWidth={1.75}
            />
            <div>
              <dt className="text-xs text-[#666666]">Best Season</dt>
              <dd className="text-xs font-semibold text-[#1C1C1C] sm:text-sm">
                {season}
              </dd>
            </div>
          </div>
        </dl>

        <p className="rounded-xl bg-[#FFF8E6] px-3 py-2 text-xs font-medium text-[#1C1C1C]">
          {highlight}
        </p>
      </div>
    </article>
  );
}
