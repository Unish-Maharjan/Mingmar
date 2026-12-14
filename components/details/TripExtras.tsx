import Image from "next/image";
import { AlertTriangle, Check, FileDown } from "lucide-react";
import DetailsSectionHeader from "./DetailsSectionHeader";
import type { TripData, TripInfoItem } from "./everestData";

// Dashboard rich text (sanitized by the backend on save).
const richText =
  "text-base leading-7 text-slate-700 [&_a]:text-[#1C1C1C] [&_a]:underline [&_h3]:mt-4 [&_h3]:font-semibold [&_h3]:text-[#1C1C1C] [&_li]:mt-1.5 [&_ol]:mt-3 [&_ol]:list-decimal [&_ol]:pl-6 [&_p+p]:mt-3 [&_strong]:text-slate-900 [&_ul]:mt-3 [&_ul]:list-disc [&_ul]:pl-6";

function InfoItem({ item }: { item: TripInfoItem }) {
  return (
    <div>
      {item.title && (
        <h3 className="font-oswald text-xl font-bold uppercase tracking-wide text-[#1C1C1C]">
          {item.title}
        </h3>
      )}
      {item.html && (
        <div className={`${item.title ? "mt-3" : ""} ${richText}`} dangerouslySetInnerHTML={{ __html: item.html }} />
      )}
      {item.list && item.list.length > 0 && (
        <ul className="mt-4 space-y-2">
          {item.list.map((entry) => (
            <li key={entry} className="flex items-start gap-3 text-base leading-7 text-slate-700">
              <Check aria-hidden="true" className="mt-1.5 h-4 w-4 shrink-0 text-emerald-600" />
              <span>{entry}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

/** Important notices: shown near the top so travellers don't miss them. */
export function TripNotices({ notices = [] }: { notices?: TripData["notices"] }) {
  if (!notices.length) return null;
  return (
    <section id="notices" aria-label="Important notice" className="scroll-mt-24">
      <div className="border-l-4 border-[#C6A76B] bg-[#C6A76B]/10 p-6 sm:p-8">
        <p className="flex items-center gap-2 font-oswald text-xl font-bold uppercase tracking-wide text-[#1C1C1C]">
          <AlertTriangle aria-hidden="true" className="h-5 w-5 text-[#9a7a3c]" />
          Important Notice
        </p>
        <div className="mt-4 space-y-6">
          {notices.map((notice, i) => (
            <InfoItem key={i} item={notice} />
          ))}
        </div>
      </div>
    </section>
  );
}

/** Essential Info, Food & Accommodation and Flexible Options. */
export function TripInfoSections({ sections = [] }: { sections?: TripData["infoSections"] }) {
  return (
    <>
      {sections.map((section) => (
        <section key={section.id} id={section.id} className="scroll-mt-24">
          <DetailsSectionHeader eyebrow="" title={section.title} />
          <div className="space-y-8 rounded-lg border border-slate-200 bg-white p-6 sm:p-8">
            {section.items.map((item, i) => (
              <InfoItem key={i} item={item} />
            ))}
          </div>
        </section>
      ))}
    </>
  );
}

function money(value: number, currency = "USD") {
  try {
    return new Intl.NumberFormat("en-US", { style: "currency", currency, maximumFractionDigits: 0 }).format(value);
  } catch {
    return `${currency} ${value}`;
  }
}

/** Optional extras travellers can add when booking. */
export function TripAddOns({
  addOns = [],
  currency,
  bookingHref,
}: {
  addOns?: TripData["addOns"];
  currency?: string;
  bookingHref: string;
}) {
  if (!addOns.length) return null;
  return (
    <section id="add-ons" className="scroll-mt-24">
      <DetailsSectionHeader eyebrow="" title="Optional Add-ons" />
      <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {addOns.map((addOn) => (
          <li key={addOn.id} className="flex gap-4 rounded-lg border border-slate-200 bg-white p-5">
            {addOn.image && (
              <div className="relative h-20 w-20 shrink-0 overflow-hidden bg-slate-100">
                <Image src={addOn.image} alt={addOn.title} fill sizes="80px" className="object-cover" />
              </div>
            )}
            <div className="min-w-0">
              <p className="font-semibold text-[#1C1C1C]">{addOn.title}</p>
              {addOn.description && (
                <p className="mt-1 text-sm leading-6 text-slate-600">{addOn.description}</p>
              )}
              <p className="mt-2 text-sm font-semibold text-slate-900">
                {addOn.price > 0 ? `+ ${money(addOn.price, currency)}` : "Price on request"}
              </p>
            </div>
          </li>
        ))}
      </ul>
      <p className="mt-4 text-sm text-slate-600">
        Choose add-ons on the{" "}
        <a href={bookingHref} className="font-semibold text-[#1C1C1C] underline underline-offset-2">
          booking page
        </a>
        .
      </p>
    </section>
  );
}

/** Closing words for the trip. */
export function TripConclusion({ html }: { html?: string }) {
  if (!html) return null;
  return (
    <section id="trip-conclusion" className="scroll-mt-24">
      <DetailsSectionHeader eyebrow="" title="Final Words" />
      <div className={richText} dangerouslySetInnerHTML={{ __html: html }} />
    </section>
  );
}

/** Real files from Dashboard → Downloads. */
export function TripDownloads({ downloads = [], title }: { downloads?: TripData["downloads"]; title: string }) {
  if (!downloads.length) return null;
  return (
    <section
      id="resources"
      aria-labelledby="trip-resources-heading"
      className="mt-20 scroll-mt-24 border-t border-slate-200/80 pt-14"
    >
      <div className="mb-6">
        <h2
          id="trip-resources-heading"
          className="font-oswald text-2xl font-bold uppercase tracking-tight text-[#1C1C1C] sm:text-3xl"
        >
          Trip Resources
        </h2>
        <p className="mt-1.5 font-sans text-sm text-slate-600">
          Guides and documents to help you prepare for the {title}.
        </p>
      </div>
      <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {downloads.map((file) => (
          <li key={file.url}>
            <a
              href={file.url}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-4 rounded-lg border border-slate-200/80 bg-white px-5 py-4 shadow-xs transition-colors hover:border-primary"
            >
              <FileDown aria-hidden="true" className="h-8 w-8 shrink-0 text-[#1C1C1C]" strokeWidth={1.5} />
              <span className="min-w-0">
                <span className="block font-sans text-sm font-semibold text-[#1C1C1C] sm:text-base">{file.title}</span>
                {file.description && (
                  <span className="mt-0.5 block font-sans text-xs text-slate-500">{file.description}</span>
                )}
                <span className="mt-1 inline-block font-sans text-xs font-medium text-sky-600 underline underline-offset-2">
                  Download
                </span>
              </span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
