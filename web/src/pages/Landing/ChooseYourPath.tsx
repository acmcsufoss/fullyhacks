import Background from "../../assets/LandingPage/ChooseYourPath/Background.png";
import BackgroundMobile from "../../assets/LandingPage/ChooseYourPath/BackgroundMobile.png";
import BackgroundMobileNight from "../../assets/LandingPage/ChooseYourPath/BackgroundMobileNight.png";
import BackgroundNight from "../../assets/LandingPage/ChooseYourPath/BackgroundNight.png";
import { SectionArt } from "../../components/SectionArt";

export function ChooseYourPath() {
  return (
    <div className="relative w-full">
      <SectionArt
        day={Background}
        night={BackgroundNight}
        mobileDay={BackgroundMobile}
        mobileNight={BackgroundMobileNight}
      />
      <div className="absolute top-0 bg-black p-2">Choose Your Path</div>
    </div>
  );
}
