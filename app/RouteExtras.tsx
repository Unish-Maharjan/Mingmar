"use client";

import { usePathname } from "next/navigation";
import Finalcta from "@/components/home/Final-cta";
import Footer from "@/components/layout/Footer";

export default function RouteExtras() {
  const pathname = usePathname();

  if (pathname === "/contact") return null;

  return (
    <>
      {/* <Finalcta /> */}
      <Footer />
    </>
  );
}
