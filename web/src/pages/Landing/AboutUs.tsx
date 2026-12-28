import Background from "../../assets/LandingPage/AboutUs/Background.png";
import BackgroundNight from "../../assets/LandingPage/AboutUs/BackgroundNight.png";
import { useTheme } from "../../lib/theme";

export function AboutUs() {
  const { theme } = useTheme();

  return (
    <div className="relative w-full">
      <img src={theme === "dark" ? BackgroundNight : Background} alt="" className="section-art" />
      <div className="absolute top-0 bg-black p-2">About Us</div>
    </div>
  );
}
