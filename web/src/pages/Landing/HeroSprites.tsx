import type { CSSProperties } from "react";
import Cloud from "../../assets/LandingPage/Hero/Cloud.svg";
import DragonRiderDown from "../../assets/LandingPage/Hero/DragonRider.svg";
import DragonRiderMid from "../../assets/LandingPage/Hero/DragonRiderMid.svg";
import DragonRiderUp from "../../assets/LandingPage/Hero/DragonRiderUp.svg";

const sundials = import.meta.glob<string>("../../assets/LandingPage/Hero/sundial/*.svg", {
  eager: true,
  import: "default",
});

interface HeroSpritesProps {
  hour: number;
}

export function HeroSprites({ hour }: HeroSpritesProps) {
  const sundial =
    sundials[`../../assets/LandingPage/Hero/sundial/Sundial${String(hour).padStart(2, "0")}.svg`];

  return (
    <>
      <img
        src={Cloud}
        alt=""
        className="hero-piece cloud-drift"
        style={
          {
            "--dx": 380,
            "--dy": 370,
            "--dw": 160,
            "--mx": 20,
            "--my": 120,
            "--mw": 80,
            "--cloud-duration": "16s",
            "--cloud-steps": 24,
            "--cloud-distance": 24,
          } as CSSProperties
        }
      />
      <img
        src={Cloud}
        alt=""
        className="hero-piece cloud-drift"
        style={
          {
            "--dx": 1970,
            "--dy": 260,
            "--dw": 160,
            "--mx": 300,
            "--my": 20,
            "--mw": 80,
            "--cloud-duration": "13s",
            "--cloud-steps": 18,
            "--cloud-distance": -18,
            animationDelay: "-5s",
          } as CSSProperties
        }
      />
      <div
        className="hero-piece"
        style={
          {
            "--dx": 134,
            "--dy": 474,
            "--dw": 678,
            "--mx": -105,
            "--my": 400,
            "--mw": 339,
            aspectRatio: "677.95 / 513.6",
          } as CSSProperties
        }
      >
        <img src={DragonRiderUp} alt="" className="dragon-frame dragon-frame-up" />
        <img src={DragonRiderMid} alt="" className="dragon-frame dragon-frame-mid" />
        <img src={DragonRiderDown} alt="" className="dragon-frame dragon-frame-down" />
      </div>
      <img
        src={sundial}
        alt=""
        className="hero-piece"
        style={
          {
            "--dx": 1040,
            "--dy": 1370,
            "--dw": 500,
            "--mx": 90,
            "--my": 735,
            "--mw": 205,
          } as CSSProperties
        }
      />
    </>
  );
}
