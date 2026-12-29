import Background from "../../assets/LandingPage/FAQ/Background.png";
import BackgroundMobile from "../../assets/LandingPage/FAQ/BackgroundMobile.png";
import BackgroundMobileNight from "../../assets/LandingPage/FAQ/BackgroundMobileNight.png";
import BackgroundNight from "../../assets/LandingPage/FAQ/BackgroundNight.png";
import { SectionArt } from "../../components/SectionArt";

export function FAQ() {
  return (
    <div className="relative w-full">
      <SectionArt
        day={Background}
        night={BackgroundNight}
        mobileDay={BackgroundMobile}
        mobileNight={BackgroundMobileNight}
      />
      <div className="absolute top-0 bg-black p-2">FAQ</div>
    </div>
  );
}
