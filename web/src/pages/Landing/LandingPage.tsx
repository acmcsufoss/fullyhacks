import { Hero } from "./Hero";
import { Header } from "./LandingHeader";
import { FAQ } from "./FAQ";
import { Footer } from "./Footer";
import { ChooseYourPath } from "./ChooseYourPath";
import { Sponsors } from "./Sponsors";
import { Teams } from "./Teams";
import { AboutUs } from "./AboutUs";

export function LandingPage() {
  return (
    <div className="min-h-screen flex flex-col w-full items-center justify-center text-slate-100 relative overflow-x-hidden">
      <Header />
      <Hero />
      <div id="about" className="w-full">
        <AboutUs />
      </div>
      <ChooseYourPath />
      <div id="sponsors" className="w-full">
        <Sponsors />
      </div>
      <div id="team" className="w-full">
        <Teams />
      </div>
      <div id="faq" className="w-full">
        <FAQ />
      </div>
      <Footer />
    </div>
  );
}
