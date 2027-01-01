import { useState } from "react";

import BronzeBanner from "../../assets/LandingPage/Sponsors/BronzeBanner.svg";
import GoldBanner from "../../assets/LandingPage/Sponsors/GoldBanner.svg";
import InKindBanner from "../../assets/LandingPage/Sponsors/InKindBanner.svg";
import NameRibbon from "../../assets/LandingPage/Sponsors/NameRibbon.svg";
import SilverBanner from "../../assets/LandingPage/Sponsors/SilverBanner.svg";
import { useSeenOnce } from "../../lib/useSeenOnce";
import { cssVars, ribbonText, type SponsorSlot, type Tier } from "./sponsorSlots";

const banners: Record<Tier, string> = {
  gold: GoldBanner,
  silver: SilverBanner,
  bronze: BronzeBanner,
  inKind: InKindBanner,
};

interface SponsorBannerProps {
  slot: SponsorSlot;
}

export function SponsorBanner({ slot }: SponsorBannerProps) {
  const [ref, seen] = useSeenOnce<HTMLDivElement>();
  const [swaying, setSwaying] = useState(false);
  const rise = seen ? "rise-in is-seen" : "rise-in";

  const banner = (
    <div
      className={swaying ? "banner-sway is-swaying relative" : "banner-sway relative"}
      onAnimationEnd={() => setSwaying(false)}
    >
      <img src={banners[slot.tier]} alt="" className="block w-full" />
      {slot.logo && (
        <img
          src={slot.logo}
          alt=""
          className="absolute top-[42%] left-1/2 max-h-[55%] w-[70%] -translate-x-1/2 -translate-y-1/2 object-contain"
        />
      )}
    </div>
  );

  return (
    <>
      {/* this box never moves: it is what gets observed and hovered */}
      <div
        ref={ref}
        className="hero-piece banner-hover"
        style={cssVars(slot.banner)}
        onPointerEnter={(event) => event.pointerType === "mouse" && setSwaying(true)}
      >
        <div className={rise}>
          {slot.url ? (
            <a
              href={slot.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={slot.name}
              className="block"
            >
              {banner}
            </a>
          ) : (
            banner
          )}
        </div>
      </div>
      <div className="hero-piece" style={cssVars(slot.ribbon)}>
        <div className={rise}>
          <img src={NameRibbon} alt="" className="block w-full" />
          <p
            className="hero-text font-cinzel font-bold text-black"
            style={cssVars(ribbonText[slot.tier])}
          >
            {slot.name ?? "Coming soon"}
          </p>
        </div>
      </div>
    </>
  );
}
