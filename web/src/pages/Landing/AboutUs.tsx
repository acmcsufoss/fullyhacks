import Background from "../../assets/LandingPage/AboutUs/Background.png";
import BackgroundMobile from "../../assets/LandingPage/AboutUs/BackgroundMobile.png";
import BackgroundMobileNight from "../../assets/LandingPage/AboutUs/BackgroundMobileNight.png";
import BackgroundNight from "../../assets/LandingPage/AboutUs/BackgroundNight.png";
import { SectionArt } from "../../components/SectionArt";

export function AboutUs() {
  return (
    <div className="relative w-full">
      <SectionArt
        day={Background}
        night={BackgroundNight}
        mobileDay={BackgroundMobile}
        mobileNight={BackgroundMobileNight}
      />
      <div className="absolute top-0 bg-black p-2">About Us</div>
    </div>
  );
}
