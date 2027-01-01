import Background from "../../assets/LandingPage/Hero/Background.png";
import BackgroundMobile from "../../assets/LandingPage/Hero/BackgroundMobile.png";
import BackgroundMobileNight from "../../assets/LandingPage/Hero/BackgroundMobileNight.png";
import BackgroundNight from "../../assets/LandingPage/Hero/BackgroundNight.png";
import { isNight } from "../../lib/fullertonTime";

interface HeroBackgroundProps {
  hour: number;
}

// the hero follows fullerton time, not the light/dark toggle
export function HeroBackground({ hour }: HeroBackgroundProps) {
  const night = isNight(hour);

  return (
    <>
      <picture>
        <source media="(min-width: 1280px)" srcSet={Background} />
        <img
          src={BackgroundMobile}
          alt=""
          className="section-art pointer-events-none select-none"
        />
      </picture>
      <div className="absolute inset-0">
        <picture>
          <source media="(min-width: 1280px)" srcSet={BackgroundNight} />
          <img
            src={BackgroundMobileNight}
            alt=""
            className="section-art hero-fade pointer-events-none select-none"
            style={{ opacity: night ? 1 : 0 }}
          />
        </picture>
      </div>
    </>
  );
}
