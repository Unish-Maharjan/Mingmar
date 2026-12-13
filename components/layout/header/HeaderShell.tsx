"use client";

import {
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";

export default function   HeaderShell({ children }: { children: ReactNode }) {
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const lastDirectionY = useRef(0);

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
      data-scrolled={scrolled}
      className={`group fixed inset-x-0 top-0 z-30 transition-[translate] duration-300 ease-in-out ${
        hidden
          ? "-translate-y-full"
          : scrolled
            ? "translate-y-2 sm:translate-y-3"
            : "translate-y-0"
      }`}
    >
      <nav className="mx-auto max-w-[1460px]">
        <div
          className={`relative z-30 flex h-14 items-center 
               justify-between gap-2 rounded-full px-5 
               transition-[background-color,box-shadow] duration-300 ease-in-out sm:px-8 lg:px-16 ${
            scrolled
              ? "bg-[#142B45]"
              : "bg-transparent shadow-none"
          }`}
        >
          {children}
        </div>
      </nav>
    </header>
  );
}