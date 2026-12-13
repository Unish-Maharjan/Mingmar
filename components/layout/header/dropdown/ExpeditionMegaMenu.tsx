"use client";

import NavigationMegaMenu from "../NavigationMegaMenu";
import { expeditionDropdown } from "./expeditionDropdown";

export default function ExpeditionMegaMenu(){
  return (
    <NavigationMegaMenu
      data={expeditionDropdown}
      href="/expeditions"
      id="expeditions"
      label="Expeditions"
    />
  );
}
