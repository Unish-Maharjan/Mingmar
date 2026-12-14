"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Heart, MapPin, Navigation, Star } from "lucide-react";

/** Coordinates use the 0-100 scale of the route SVG's viewBox. */
export type TrekkingRoutePoint = readonly [x: number, y: number];

export interface TrekkingCardProps {
  title: string;
  location: string;
  image: string;
  imageAlt: string;
  href: string;
  distance: string;
  elevation: string;
  duration: string;
  difficulty: string;
  difficultyScale: 1 | 2 | 3 | 4 | 5;
  rating?: number;
  routePoints?: readonly [
    TrekkingRoutePoint,
    TrekkingRoutePoint,
    ...TrekkingRoutePoint[],
  ];
  badge?: string;
  initiallyFavorite?: boolean;
  onFavoriteChange?: (isFavorite: boolean) => void;
}

const defaultRoutePoints: readonly TrekkingRoutePoint[] = [
  [10, 86],
  [23, 72],
  [34, 69],
  [43, 53],
  [55, 58],
  [66, 42],
  [77, 35],
  [89, 15],
];

export default function TrekkingCard({
  title,
  location,
  image,
  imageAlt,
  href,
  elevation,
  duration,
  difficulty,
  difficultyScale,
  rating,
  routePoints,
  badge,
  initiallyFavorite = false,
  onFavoriteChange,
}: TrekkingCardProps) {
  const [isFavorite, setIsFavorite] = useState(initiallyFavorite);
  const visibleRoutePoints = routePoints ?? defaultRoutePoints;
  const route = visibleRoutePoints.map(([x, y]) => `${x},${y}`).join(" ");
  const start = visibleRoutePoints[0];
  const end = visibleRoutePoints[visibleRoutePoints.length - 1];
  const anchorId = href.split("#")[0].split("/").filter(Boolean).pop();

  function toggleFavorite() {
    const nextFavorite = !isFavorite;
    setIsFavorite(nextFavorite);
    onFavoriteChange?.(nextFavorite);
  }

  return (
    <article
      className="scroll-mt-24 rounded-3xl border border-[#E5E5E5] bg-[#FFF8E6] p-3 shadow-md sm:p-4"
      id={anchorId}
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
          {badge && (
            <span className="rounded-full bg-[#FFF8E6] px-3 py-2 text-xs font-medium text-[#1C1C1C]">
              {badge}
            </span>
          )}
          <button
            aria-label={
              isFavorite
                ? `Remove ${title} from favorites`
                : `Add ${title} to favorites`
            }
            aria-pressed={isFavorite}
            className="flex size-9 items-center justify-center rounded-full bg-[#FFF8E6] text-[#1C1C1C]"
            onClick={toggleFavorite}
            type="button"
          >
            <Heart
              aria-hidden="true"
              className={isFavorite ? "fill-primary text-primary" : ""}
              size={18}
              strokeWidth={1.75}
            />
          </button>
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
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#FFF8E6] px-4 py-3 text-xs font-semibold text-[#1C1C1C] hover:bg-[#FFF8E6] sm:px-5 sm:text-sm"
            href={href.split("#")[0]}
          >
            View itinerary
            <Navigation aria-hidden="true" size={16} strokeWidth={1.75} />
          </Link>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-[1.15fr_0.85fr] items-stretch gap-3 sm:gap-4">
        <div className="flex min-w-0 flex-col justify-between py-0.5">
          <dl className="grid grid-cols-2 gap-2">
            <div className="flex flex-col-reverse">
              <dt className="text-xs text-[#666666]">Elevation</dt>
              <dd className="whitespace-nowrap text-xs font-semibold text-[#1C1C1C] sm:text-sm">
                {elevation}
              </dd>
            </div>
            <div className="flex flex-col-reverse">
              <dt className="text-xs text-[#666666]">Duration</dt>
              <dd className="whitespace-nowrap text-xs font-semibold text-[#1C1C1C] sm:text-sm">
                {duration}
              </dd>
            </div>
          </dl>

          <div
            className={`mt-4 grid items-end gap-3 ${
              rating === undefined ? "grid-cols-1" : "grid-cols-[1fr_auto]"
            }`}
          >
            <div>
              <div className="flex items-baseline justify-between gap-2">
                <p className="text-xs text-[#666666]">Difficulty</p>
                <p className="text-right text-xs font-semibold text-[#1C1C1C]">{difficulty} <span className="font-normal text-[#666666]">{difficultyScale}/5</span></p>
              </div>
              <div
                aria-label={`${difficulty}, ${difficultyScale} out of 5 difficulty`}
                aria-valuemax={5}
                aria-valuemin={1}
                aria-valuenow={difficultyScale}
                className="mt-2 flex gap-1.5"
                role="progressbar"
              >
                {Array.from({ length: 5 }, (_, index) => (
                  <span
                    aria-hidden="true"
                    className={`h-2 flex-1 rounded-sm ${index < difficultyScale ? "bg-primary" : "border border-[#E5E5E5] bg-white"}`}
                    key={index}
                  />
                ))}
              </div>
              <div aria-hidden="true" className="mt-1 flex justify-between text-[10px] text-[#666666]">
                <span>Easy</span>
                <span>Challenging</span>
              </div>
            </div>
            {rating !== undefined && (
              <div>
                <p className="flex items-center gap-1 text-sm font-semibold text-[#1C1C1C]">
                  {rating.toFixed(1)}
                  <Star
                    aria-hidden="true"
                    className="fill-primary text-primary"
                    size={15}
                  />
                </p>
                <p className="text-xs text-[#666666]">Rating</p>
              </div>
            )}
          </div>
        </div>

        <div className="relative h-24 overflow-hidden rounded-2xl bg-[#FFF8E6] sm:h-28">
          <svg
            aria-hidden="true"
            className="absolute inset-0 size-full p-3.5"
            preserveAspectRatio="none"
            viewBox="0 0 100 100"
          >
            {visibleRoutePoints.length > 1 && (
              <>
                <polyline
                  fill="none"
                  points={route}
                  stroke="#1C1C1C"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                />
                <circle cx={start?.[0]} cy={start?.[1]} fill="#1C1C1C" r="3" />
                <circle cx={end?.[0]} cy={end?.[1]} fill="#1C1C1C" r="3" />
              </>
            )}
          </svg>
        </div>
      </div>
    </article>
  );
}
