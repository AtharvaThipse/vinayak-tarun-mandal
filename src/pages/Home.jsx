import Hero from "../components/Hero";
import About from "../components/About";
import Mission from "../components/Mission";
import Committee from "../components/Committee";
import Activities from "../components/Activities";
import Events from "../components/Events";
import Gallery from "../components/Gallery";
import Donation from "../components/Donation";
import Contact from "../components/Contact";

function Home() {
  return (
    <>
      <Hero />
      <About />
      <Mission />
      <Activities />
      <Committee />
      <Events />
      <Gallery />
      <Donation />
      <Contact />
    </>
  );
}

export default Home;
