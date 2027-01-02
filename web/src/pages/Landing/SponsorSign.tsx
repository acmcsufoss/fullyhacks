import { useSeenOnce } from "../../lib/useSeenOnce";
import { cssVars, type Place, type TextPlace } from "./sponsorSlots";

interface SponsorSignProps {
  as: "h2" | "h3";
  art: string;
  place: Place;
  text: TextPlace;
  color: string;
  children: string;
}

export function SponsorSign({ as: Heading, art, place, text, color, children }: SponsorSignProps) {
  const [ref, seen] = useSeenOnce<HTMLDivElement>();

  return (
    <div ref={ref} className="hero-piece" style={cssVars(place)}>
      <div className={seen ? "rise-in is-seen" : "rise-in"}>
        <img src={art} alt="" className="block w-full" />
        <Heading className="hero-text font-cinzel font-bold" style={{ ...cssVars(text), color }}>
          {children}
        </Heading>
      </div>
    </div>
  );
}
