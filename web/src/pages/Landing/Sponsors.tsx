import Background from "../../assets/LandingPage/Sponsors/Background.png";
import BackgroundNight from "../../assets/LandingPage/Sponsors/BackgroundNight.png";
import { useTheme } from "../../lib/theme";

export function Sponsors() {
  const { theme } = useTheme();

  return (
    // pulls the castle wall up over the snow, 14 art pixels like in figma
    <div className="relative mt-[calc(-14*var(--art-px))] w-full">
      <img src={theme === "dark" ? BackgroundNight : Background} alt="" className="section-art" />
      <div className="absolute top-0 bg-black p-2">Sponsors</div>
    </div>
  );
}
