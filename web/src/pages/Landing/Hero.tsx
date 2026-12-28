import Background from "../../assets/LandingPage/Hero/Background.png";
import BackgroundNight from "../../assets/LandingPage/Hero/BackgroundNight.png";
import { useTheme } from "../../lib/theme";

export function Hero() {
  const { theme } = useTheme();

  return (
    <div className="relative w-full">
      <img src={theme === "dark" ? BackgroundNight : Background} alt="" className="section-art" />
      <div className="absolute top-40 bg-black p-2">Hero</div>
    </div>
  );
}
