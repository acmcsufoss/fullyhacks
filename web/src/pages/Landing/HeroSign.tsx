import type { CSSProperties } from "react";

import CountdownBoard from "../../assets/LandingPage/Hero/CountdownBoard.svg";
import TitleBanner from "../../assets/LandingPage/Hero/TitleBanner.svg";
import { useCountdown } from "../../lib/countdown";

export function HeroSign() {
  const { label, text } = useCountdown();

  return (
    <>
      <div
        className="hero-piece hero-content"
        style={
          {
            "--dx": 755,
            "--dy": 196,
            "--dw": 1048,
            "--mx": 40,
            "--my": 93,
            "--mw": 309,
          } as CSSProperties
        }
      >
        <img src={TitleBanner} alt="" className="block w-full" />
        <h1
          className="hero-text font-cinzel font-bold text-[#33241a]"
          style={{ "--dty": 87, "--dts": 72, "--mty": 25, "--mts": 21 } as CSSProperties}
        >
          FullyHacks 2027
        </h1>
      </div>
      <div
        className="hero-piece hero-content"
        style={
          {
            "--dx": 870,
            "--dy": 430,
            "--dw": 820,
            "--mx": 30,
            "--my": 175,
            "--mw": 328,
          } as CSSProperties
        }
      >
        <img src={CountdownBoard} alt="" className="block w-full" />
        <p
          className="hero-text font-pixelify text-[#203637]"
          style={{ "--dty": 65, "--dts": 55, "--mty": 25, "--mts": 22 } as CSSProperties}
        >
          MARCH 20 to 21, 2027
        </p>
        <p
          className="hero-text font-pixelify font-semibold text-[#203637]"
          style={{ "--dty": 192, "--dts": 91, "--mty": 77, "--mts": 36 } as CSSProperties}
        >
          {text}
        </p>
        <p
          className="hero-text font-pixelify text-[#203637]"
          style={{ "--dty": 323, "--dts": 46, "--mty": 129, "--mts": 18 } as CSSProperties}
        >
          {label}
        </p>
      </div>
    </>
  );
}
