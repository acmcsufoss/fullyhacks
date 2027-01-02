import { useTheme } from "../lib/theme";

interface SectionArtProps {
  day: string;
  night: string;
  mobileDay: string;
  mobileNight: string;
}

// a section's background, uses the mobile art in portrait windows
export function SectionArt({ day, night, mobileDay, mobileNight }: SectionArtProps) {
  const { theme } = useTheme();
  const dark = theme === "dark";

  return (
    <picture>
      <source media="(min-aspect-ratio: 1/1)" srcSet={dark ? night : day} />
      <img src={dark ? mobileNight : mobileDay} alt="" className="section-art" />
    </picture>
  );
}
