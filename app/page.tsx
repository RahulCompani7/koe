import Nav from "./components/Nav";
import Hero from "./components/Hero";
import Problem from "./components/Problem";
import HowItWorks from "./components/HowItWorks";
import Reliability from "./components/Reliability";
import Comparison from "./components/Comparison";
import ClosingCTA from "./components/ClosingCTA";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Problem />
        <HowItWorks />
        <Reliability />
        <Comparison />
        <ClosingCTA />
      </main>
      <Footer />
    </>
  );
}
