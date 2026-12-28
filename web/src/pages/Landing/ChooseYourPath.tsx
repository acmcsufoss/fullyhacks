import Background from "../../assets/LandingPage/ChooseYourPath/Background.png";

export function ChooseYourPath() {
  return (
    <div className="relative w-full">
      <img src={Background} alt="" className="section-art" />
      <div className="absolute top-0 bg-black p-2">Choose Your Path</div>
    </div>
  );
}
