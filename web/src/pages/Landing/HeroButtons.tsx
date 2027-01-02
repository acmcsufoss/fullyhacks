import type { CSSProperties } from "react";
import { Link } from "react-router-dom";
import ApplyButton from "../../assets/LandingPage/Hero/ApplyButton.svg";
import SponsorButton from "../../assets/LandingPage/Hero/SponsorButton.svg";

export function HeroButtons() {
  return (
    <>
      <Link
        to="/apply"
        className="hero-piece hero-content pixel-button"
        style={
          {
            "--dx": 870,
            "--dy": 860,
            "--dw": 410,
            "--mx": 25,
            "--my": 362,
            "--mw": 165,
          } as CSSProperties
        }
      >
        <img src={ApplyButton} alt="" draggable={false} className="block w-full select-none" />
        <span
          className="hero-text font-cinzel font-bold text-[#263c32]"
          style={{ top: "50%", "--tx": "44%", "--dts": 38, "--mts": 18 } as CSSProperties}
        >
          APPLY HERE
        </span>
      </Link>
      <a
        href="mailto:fullyhacks@acmcsuf.com"
        className="hero-piece hero-content pixel-button"
        style={
          {
            "--dx": 1300,
            "--dy": 863,
            "--dw": 389,
            "--mx": 200,
            "--my": 362,
            "--mw": 165,
          } as CSSProperties
        }
      >
        <img src={SponsorButton} alt="" draggable={false} className="block w-full select-none" />
        <span
          className="hero-text font-cinzel font-bold text-[#f4e5bb]"
          style={{ top: "50%", "--dts": 33, "--mts": 17 } as CSSProperties}
        >
          SPONSOR US
        </span>
      </a>
    </>
  );
}
