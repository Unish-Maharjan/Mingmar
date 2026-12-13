"use client";

import { trekkingDropdown } from "../dropdown/trekkingDropdown";
import NavigationMegaMenu from "../NavigationMegaMenu";

export default function TrekkingDropdown() {
  return (
    <NavigationMegaMenu
      data={trekkingDropdown}
      href="/trekking"
      id="trekking"
      label="Trekking"
    />
  );
}