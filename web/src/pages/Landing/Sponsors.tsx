import { Fragment } from "react";

import Background from "../../assets/LandingPage/Sponsors/Background.png";
import BackgroundMobile from "../../assets/LandingPage/Sponsors/BackgroundMobile.png";
import BackgroundMobileNight from "../../assets/LandingPage/Sponsors/BackgroundMobileNight.png";
import BackgroundNight from "../../assets/LandingPage/Sponsors/BackgroundNight.png";
import BronzeSign from "../../assets/LandingPage/Sponsors/BronzeSign.svg";
import GoldSign from "../../assets/LandingPage/Sponsors/GoldSign.svg";
import InKindSign from "../../assets/LandingPage/Sponsors/InKindSign.svg";
import SilverSign from "../../assets/LandingPage/Sponsors/SilverSign.svg";
import TitleSign from "../../assets/LandingPage/Sponsors/TitleSign.svg";
import { SectionArt } from "../../components/SectionArt";
import { SponsorBanner } from "./SponsorBanner";
import { SponsorCrowd } from "./SponsorCrowd";
import { SponsorSign } from "./SponsorSign";
import { sponsorSlots, tierSigns, tierText, titleSign, titleText, type Tier } from "./sponsorSlots";

const signs: Record<Tier, string> = {
  gold: GoldSign,
  silver: SilverSign,
  bronze: BronzeSign,
  inKind: InKindSign,
};

export function Sponsors() {
  return (
    // pulls the castle wall up over the snow, 140px on desktop and 66px of 390 on mobile like in figma
    <div className="relative -mt-[16.923%] w-full desktop:mt-[calc(-14*var(--art-px))]">
      <SectionArt
        day={Background}
        night={BackgroundNight}
        mobileDay={BackgroundMobile}
        mobileNight={BackgroundMobileNight}
      />
      <SponsorCrowd />
      <SponsorSign as="h2" art={TitleSign} place={titleSign} text={titleText} color="#fff2d4">
        SPONSORS
      </SponsorSign>
      {tierSigns.map(({ tier, label, sign }) => (
        <Fragment key={tier}>
          <SponsorSign as="h3" art={signs[tier]} place={sign} text={tierText} color="#ffffff">
            {label}
          </SponsorSign>
          {sponsorSlots
            .filter((slot) => slot.tier === tier)
            .map((slot) => (
              <SponsorBanner key={slot.banner.dx} slot={slot} />
            ))}
        </Fragment>
      ))}
    </div>
  );
}
