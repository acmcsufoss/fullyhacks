import { useFullertonHour } from "../../lib/fullertonTime";
import { HeroBackground } from "./HeroBackground";
import { HeroButtons } from "./HeroButtons";
import { HeroSign } from "./HeroSign";
import { HeroSprites } from "./HeroSprites";

export function Hero() {
  const hour = useFullertonHour();

  return (
    <section className="relative w-full">
      <HeroBackground hour={hour} />
      <HeroSprites hour={hour} />
      <HeroSign />
      <HeroButtons />
    </section>
  );
}
