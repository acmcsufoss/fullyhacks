import NavBar from "../../assets/LandingPage/Header/NavBar.svg";

export function Header() {
  return (
    // same spot as figma, 340px from the left of the 2560px wide art. mobile has no top bar
    <div className="hidden desktop:block absolute top-[9px] left-[calc(50%-94*var(--art-px))] z-10 w-[calc(186*var(--art-px))]">
      <img src={NavBar} alt="" className="w-full" />
      <div className="absolute top-0 left-1/2 bg-black p-2">Navbar</div>
    </div>
  );
}
