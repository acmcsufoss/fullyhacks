import Background from "../../assets/LandingPage/Footer/Background.png";

export function Footer() {
  return (
    <div className="relative w-full">
      <img src={Background} alt="" className="section-art" />
      <div className="absolute top-0 bg-black p-2">Footer</div>
    </div>
  );
}
