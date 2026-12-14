"use client";

import { usePathname } from "next/navigation";
import {
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";

export default function HeaderShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const lastDirectionY = useRef(0);
  const isSolid =
    scrolled ||
    pathname.startsWith("/customize-trip") ||
    pathname.startsWith("/contact");

  useEffect(() => {
    const onScroll = () => {
      const currentY = window.scrollY;
      setScrolled(currentY > 10);

      if (currentY <= 10) {
        setHidden(false);
        lastDirectionY.current = currentY;
      } else if (Math.abs(currentY - lastDirectionY.current) >= 4) {
        setHidden(currentY > lastDirectionY.current);
        lastDirectionY.current = currentY;
      }
    };

    lastDirectionY.current = window.scrollY;
    setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      data-scrolled={isSolid}
      className={`group fixed inset-x-0 top-0 z-30 font-[family-name:var(--font-oswald)] transition-[translate] duration-300 ease-in-out ${
        hidden ? "-translate-y-full" : "translate-y-0"
      }`}
    >
      <nav className="w-full">
        <div
          className={`relative z-30 flex h-16 items-center justify-between gap-2 px-5 transition-[background-color,box-shadow] duration-300 ease-in-out sm:px-8 lg:px-16 ${
            isSolid
              ? "border-b border-[#E5E5E5] bg-white"
              : "bg-transparent shadow-none"
          }`}
        >
          {children}
        </div>
      </nav>
    </header>
  );
}
