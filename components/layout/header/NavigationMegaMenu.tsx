"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { createPortal } from "react-dom";
import {
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { ArrowRight, ChevronDown } from "lucide-react";

export interface NavigationDropdownData {
  heading: string;
  columns: {
    title: string;
    links: { label: string; href: string }[];
  }[];
  featured: {
    label: string;
    title: string;
    description: string;
    region: string;
    image: string;
    href: string;
    cta: string;
    duration?: string;
    difficulty?: string;
  };
  footer: { label: string; href: string };
}

interface NavigationMegaMenuBaseProps {
  id: string;
  label: string;
  href: string;
  panelPosition?: "center" | "right";
  panelClassName?: string;
}

type NavigationMegaMenuProps = NavigationMegaMenuBaseProps &
  (
    | { data: NavigationDropdownData; content?: never }
    | { data?: never; content: ReactNode }
  );

export default function NavigationMegaMenu({
  id,
  label,
  href,
  panelPosition = "center",
  panelClassName,
  data,
  content,
}: NavigationMegaMenuProps) {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const isActiveRoute =
    pathname.startsWith("/trekking") ||
    pathname.startsWith("/expeditions") ||
    pathname.startsWith("/activities");
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const triggerRef = useRef<HTMLAnchorElement>(null);
  const suppressFocusOpen = useRef(false);
  const featuredDetails = data
    ? [
        data.featured.duration,
        data.featured.difficulty,
        data.featured.region,
      ].filter((detail): detail is string => Boolean(detail))
    : [];

  useEffect(() => {
    return () => {
      if (closeTimer.current) {
        clearTimeout(closeTimer.current);
      }
    };
  }, []);

  useEffect(() => {
    if (!isOpen) return;

    const bodyOverflow = document.body.style.overflow;
    const documentOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsOpen(false);
        if (document.activeElement !== triggerRef.current) {
          suppressFocusOpen.current = true;
          triggerRef.current?.focus();
        }
      }
    }

    function handleScrollBlock(event: WheelEvent | TouchEvent) {
      if (
        event.target instanceof Element &&
        event.target.closest(`#${id}-mega-menu`)
      ) {
        return;
      }
      event.preventDefault();
    }

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("wheel", handleScrollBlock, { passive: false });
    window.addEventListener("touchmove", handleScrollBlock, { passive: false });
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("wheel", handleScrollBlock);
      window.removeEventListener("touchmove", handleScrollBlock);
      document.body.style.overflow = bodyOverflow;
      document.documentElement.style.overflow = documentOverflow;
    };
  }, [id, isOpen]);

  function openMenu() {
    if (closeTimer.current) {
      clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }
    setIsOpen(true);
  }

  function scheduleClose() {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => {
      setIsOpen(false);
      closeTimer.current = null;
    }, 300);
  }

  return (
    <>
      <li
        className={panelPosition === "right" ? "relative" : undefined}
        onBlur={(event) => {
          const nextTarget = event.relatedTarget;
          if (
            !(nextTarget instanceof Node) ||
            !event.currentTarget.contains(nextTarget)
          ) {
            scheduleClose();
          }
        }}
        onMouseEnter={openMenu}
        onMouseLeave={scheduleClose}
      >
        <Link
          aria-controls={`${id}-mega-menu`}
          aria-expanded={isOpen}
          className={`relative flex cursor-pointer items-center gap-1 py-2 text-sm text-white transition-colors hover:text-primary group-data-[scrolled=true]:text-[#1C1C1C] group-data-[scrolled=true]:hover:text-primary after:absolute after:bottom-0 after:left-1/2 after:h-1 after:w-5 after:-translate-x-1/2 after:origin-center after:rounded-full after:bg-primary after:transition-[transform,opacity] after:duration-200 ${
            isOpen || isActiveRoute
              ? "font-semibold after:scale-x-100 after:opacity-100"
              : "after:scale-x-0 after:opacity-0 hover:after:scale-x-100 hover:after:opacity-100"
          }`}
          href={href}
          onFocus={() => {
            if (suppressFocusOpen.current) {
              suppressFocusOpen.current = false;
              return;
            }
            openMenu();
          }}
          onClick={() => setIsOpen(false)}
          ref={triggerRef}
        >
          {label}
          <ChevronDown
            aria-hidden="true"
            className={`transition-transform duration-200 ${
              isOpen ? "rotate-180" : ""
            }`}
            size={14}
            strokeWidth={1.5}
          />
        </Link>

        {isOpen && (
          <div
            className={`z-40 rounded-2xl border border-[#E5E5E5] bg-[#FFF8E6] shadow-md ${
              panelPosition === "right"
                ? "absolute right-0 top-full mt-2"
                : "fixed left-1/2 top-[88px] -translate-x-1/2"
            } ${
              panelClassName ??
              "min-h-[420px] w-[calc(100vw-2rem)] max-w-[1680px] p-6 sm:p-8 lg:p-10"
            }`}
            id={`${id}-mega-menu`}
            onClick={(event) => {
              if (
                event.target instanceof Element &&
                event.target.closest("a")
              ) {
                setIsOpen(false);
              }
            }}
            onMouseEnter={openMenu}
            onMouseLeave={scheduleClose}
          >
            {data ? (
              <>
                <div className="grid gap-6 lg:grid-cols-[1fr_1.05fr]">
                  <div>
                    <h2 className="mb-4 text-xl font-semibold text-[#1C1C1C]">
                      {data.heading}
                    </h2>
                    <div className="grid gap-4 sm:grid-cols-2">
                      {data.columns.map((column) => (
                        <section key={column.title}>
                          <h3 className="mb-2 text-xs font-semibold uppercase tracking-wide text-[#666666]">
                            {column.title}
                          </h3>
                          <ul className="flex flex-col gap-2">
                            {column.links.map((link) => (
                              <li key={link.href}>
                                <Link
                                  className="text-sm text-[#1C1C1C] transition-colors hover:text-primary"
                                  href={link.href}
                                >
                                  {link.label}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </section>
                      ))}
                    </div>
                  </div>

                  <article className="overflow-hidden rounded-xl bg-[#FFF8E6]">
                    <div className="relative aspect-[16/5]">
                      <Image
                        alt={data.featured.title}
                        className="object-cover"
                        fill
                        loading="eager"
                        sizes="(max-width: 1023px) 100vw, 50vw"
                        src={data.featured.image}
                      />
                      <p className="absolute left-4 top-4 rounded-full bg-[#FFF8E6] px-3 py-1 text-xs font-semibold text-[#1C1C1C]">
                        {data.featured.label}
                      </p>
                    </div>
                    <div className="p-4">
                      <h3 className="text-lg font-semibold text-[#1C1C1C]">
                        {data.featured.title}
                      </h3>
                      <p className="mt-2 text-sm leading-5 text-[#666666]">
                        {data.featured.description}
                      </p>
                      <p className="mt-2 text-xs text-[#666666]">
                        {featuredDetails.join(" · ")}
                      </p>
                      <Link
                        className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-[#1C1C1C] hover:text-primary"
                        href={data.featured.href}
                      >
                        {data.featured.cta}
                        <ArrowRight aria-hidden="true" size={16} />
                      </Link>
                    </div>
                  </article>
                </div>
                <div className="mt-5 border-t border-[#E5E5E5] pt-4">
                  <Link
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[#1C1C1C] hover:text-primary"
                    href={data.footer.href}
                  >
                    {data.footer.label}
                    <ArrowRight aria-hidden="true" size={16} />
                  </Link>
                </div>
              </>
            ) : (
              content
            )}
          </div>
        )}
      </li>

      {isOpen &&
        typeof document !== "undefined" &&
        createPortal(
          <button
            aria-label={`Close ${label.toLowerCase()} menu`}
            className="fixed inset-0 z-20 bg-[#1C1C1C]/20 backdrop-blur-sm"
            onClick={() => setIsOpen(false)}
            tabIndex={-1}
            type="button"
          />,
          document.body,
        )}
    </>
  );
}
