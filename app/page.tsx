import SideNav from "./components/SideNav";
import Hero from "./components/Hero";
import Marquee from "./components/Marquee";
import PassPhoto from "./components/PassPhoto";
import NightShift from "./components/NightShift";
import Rooms from "./components/Rooms";
import Cost from "./components/Cost";
import Calculator from "./components/Calculator";
import HowItWorks from "./components/HowItWorks";
import Trust from "./components/Trust";
import Why from "./components/Why";
import BuiltWith from "./components/BuiltWith";
import WaveDivider from "./components/WaveDivider";
import CTA from "./components/CTA";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <>
      <SideNav />
      <div className="koe-root">
        <Hero />
        <Marquee />
        <PassPhoto />
        <NightShift />
        <Rooms />
        <Cost />
        <Calculator />
        <HowItWorks />
        <Trust />
        <Why />
        <BuiltWith />
        <WaveDivider />
        <CTA />
        <Footer />
      </div>
    </>
  );
}
