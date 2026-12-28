import { useTheme } from "../lib/theme";

interface SectionArtProps {
  day: string;
  night: string;
  mobileDay: string;
  mobileNight: string;
}

// a section's background, uses the mobile art under 1280px
export function SectionArt({ day, night, mobileDay, mobileNight }: SectionArtProps) {
  const { theme } = useTheme();
  const dark = theme === "dark";

  return (
    <picture>
      <source media="(min-width: 1280px)" srcSet={dark ? night : day} />
      <img src={dark ? mobileNight : mobileDay} alt="" className="section-art" />
    </picture>
  );
}
