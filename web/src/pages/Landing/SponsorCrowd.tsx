import { useSyncExternalStore } from "react";

import Crowd from "../../assets/LandingPage/Sponsors/Crowd.png";
import CrowdNight from "../../assets/LandingPage/Sponsors/CrowdNight.png";
import { useTheme } from "../../lib/theme";

const desktop = window.matchMedia("(min-width: 1280px)");

function subscribe(listener: () => void) {
  desktop.addEventListener("change", listener);
  return () => desktop.removeEventListener("change", listener);
}

// desktop only. not rendered under 1280px so phones never download it
export function SponsorCrowd() {
  const { theme } = useTheme();
  const isDesktop = useSyncExternalStore(subscribe, () => desktop.matches);

  if (!isDesktop) return null;

  return (
    <div className="pointer-events-none absolute inset-0">
      <img src={theme === "dark" ? CrowdNight : Crowd} alt="" className="section-art select-none" />
    </div>
  );
}
