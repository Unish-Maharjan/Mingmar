"use client";

import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef } from "react";
import gsap from "gsap";

export default function PageTransition() {
  const router = useRouter();
  const pathname = usePathname();
  const overlayRef = useRef<HTMLDivElement>(null);
  const pendingUrl = useRef<string | null>(null);
  const animation = useRef<gsap.core.Tween | null>(null);

  useEffect(() => {
    function handleClick(event: MouseEvent) {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return;
      }

      const target = event.target;
      if (!(target instanceof Element)) return;
      const link = target.closest<HTMLAnchorElement>("a[href]");
      if (!link || link.target || link.hasAttribute("download") || link.closest("[data-no-page-transition]")) return;

      const destination = new URL(link.href, window.location.href);
      if (
        destination.origin !== window.location.origin ||
        destination.pathname === window.location.pathname
      ) {
        return;
      }

      const destinationHref = `${destination.pathname}${destination.search}${destination.hash}`;
      event.preventDefault();

      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        router.push(destinationHref);
        return;
      }

      if (pendingUrl.current) return;
      pendingUrl.current = destination.href;

      const overlay = overlayRef.current;
      if (!overlay) {
        router.push(destinationHref);
        return;
      }

      gsap.set(overlay, { autoAlpha: 1, yPercent: 100 });
      animation.current = gsap.to(overlay, {
        yPercent: 0,
        duration: 0.65,
        ease: "power3.inOut",
        onComplete: () => router.push(destinationHref, { scroll: false }),
      });
    }

    document.addEventListener("click", handleClick, true);
    return () => {
      document.removeEventListener("click", handleClick, true);
      animation.current?.kill();
    };
  }, [router]);

  useEffect(() => {
    if (!pendingUrl.current) return;

    const target = new URL(pendingUrl.current);
    if (target.pathname !== pathname) return;

    const overlay = overlayRef.current;
    if (!overlay) {
      pendingUrl.current = null;
      return;
    }

    animation.current = gsap.to(overlay, {
      yPercent: -100,
      duration: 0.65,
      ease: "power3.inOut",
      onComplete: () => {
        gsap.set(overlay, { autoAlpha: 0, yPercent: 100 });
        pendingUrl.current = null;
      },
    });
  }, [pathname]);

  return (
    <div
      aria-hidden="true"
      className="invisible pointer-events-auto fixed inset-0 z-[100] flex items-center justify-center bg-primary opacity-0"
      ref={overlayRef}
    >
      <div className="relative flex size-[min(60vw,420px)] items-center justify-center">
        <Image
          alt=""
          className="object-contain object-center mix-blend-multiply"
          fill
          priority
          sizes="(max-width: 640px) 60vw, 420px"
          src="/logo/transition.png"
        />
      </div>
    </div>
  );
}
