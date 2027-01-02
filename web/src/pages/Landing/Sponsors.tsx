import Background from "../../assets/LandingPage/Sponsors/Background.png";
import BackgroundMobile from "../../assets/LandingPage/Sponsors/BackgroundMobile.png";
import BackgroundMobileNight from "../../assets/LandingPage/Sponsors/BackgroundMobileNight.png";
import BackgroundNight from "../../assets/LandingPage/Sponsors/BackgroundNight.png";
import { SectionArt } from "../../components/SectionArt";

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
      <div className="absolute top-0 bg-black p-2">Sponsors</div>
    </div>
  );
}
