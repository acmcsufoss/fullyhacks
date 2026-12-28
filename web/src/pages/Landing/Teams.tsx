import Background from "../../assets/LandingPage/Teams/Background.png";
import BackgroundNight from "../../assets/LandingPage/Teams/BackgroundNight.png";
import { useTheme } from "../../lib/theme";

export function Teams() {
  const { theme } = useTheme();

  return (
    <div className="relative w-full">
      <img src={theme === "dark" ? BackgroundNight : Background} alt="" className="section-art" />
      <div className="absolute top-0 bg-black p-2">Teams</div>
    </div>
  );
}
