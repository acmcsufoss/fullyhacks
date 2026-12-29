import Background from "../../assets/LandingPage/Teams/Background.png";
import BackgroundMobile from "../../assets/LandingPage/Teams/BackgroundMobile.png";
import BackgroundMobileNight from "../../assets/LandingPage/Teams/BackgroundMobileNight.png";
import BackgroundNight from "../../assets/LandingPage/Teams/BackgroundNight.png";
import { SectionArt } from "../../components/SectionArt";

export function Teams() {
  return (
    <div className="relative w-full">
      <SectionArt
        day={Background}
        night={BackgroundNight}
        mobileDay={BackgroundMobile}
        mobileNight={BackgroundMobileNight}
      />
      <div className="absolute top-0 bg-black p-2">Teams</div>
    </div>
  );
}
