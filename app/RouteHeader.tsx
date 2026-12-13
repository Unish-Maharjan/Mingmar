"use client";

import { usePathname } from "next/navigation";
import Header from "@/components/layout/header/Header";

export default function RouteHeader() {
  const pathname = usePathname();

  return pathname === "/contact" ? null : <Header />;
}
