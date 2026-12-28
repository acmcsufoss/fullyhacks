import Background from "../../assets/LandingPage/Hero/Background.png";
import BackgroundMobile from "../../assets/LandingPage/Hero/BackgroundMobile.png";
import BackgroundMobileNight from "../../assets/LandingPage/Hero/BackgroundMobileNight.png";
import BackgroundNight from "../../assets/LandingPage/Hero/BackgroundNight.png";
import { SectionArt } from "../../components/SectionArt";

export function Hero() {
  return (
    <div className="relative w-full">
      <SectionArt
        day={Background}
        night={BackgroundNight}
        mobileDay={BackgroundMobile}
        mobileNight={BackgroundMobileNight}
      />
      <div className="absolute top-40 bg-black p-2">Hero</div>
    </div>
  );
}
