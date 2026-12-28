import Background from "../../assets/LandingPage/Footer/Background.png";
import BackgroundMobile from "../../assets/LandingPage/Footer/BackgroundMobile.png";
import BackgroundMobileNight from "../../assets/LandingPage/Footer/BackgroundMobileNight.png";
import BackgroundNight from "../../assets/LandingPage/Footer/BackgroundNight.png";
import { SectionArt } from "../../components/SectionArt";

export function Footer() {
  return (
    <div className="relative w-full">
      <SectionArt
        day={Background}
        night={BackgroundNight}
        mobileDay={BackgroundMobile}
        mobileNight={BackgroundMobileNight}
      />
      <div className="absolute top-0 bg-black p-2">Footer</div>
    </div>
  );
}
