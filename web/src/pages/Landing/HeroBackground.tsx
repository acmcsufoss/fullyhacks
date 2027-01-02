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
        <source media="(min-aspect-ratio: 1/1)" srcSet={Background} width={2560} height={2270} />
        <img
          src={BackgroundMobile}
          alt=""
          width={390}
          height={1140}
          className="section-art pointer-events-none select-none"
        />
      </picture>
      <div className="absolute inset-0">
        <picture>
          <source
            media="(min-aspect-ratio: 1/1)"
            srcSet={BackgroundNight}
            width={2560}
            height={2270}
          />
          <img
            src={BackgroundMobileNight}
            alt=""
            width={390}
            height={1140}
            className="section-art hero-fade pointer-events-none select-none"
            style={{ opacity: night ? 1 : 0 }}
          />
        </picture>
      </div>
    </>
  );
}
