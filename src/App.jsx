import Navbar from "./components/Navbar";
import Hero from "./sections/Hero";
import WhyBruddas from "./sections/WhyBruddas";
import Reviews from "./sections/Reviews";
import Services from "./sections/Services";
import Team from "./sections/Team";
import Gallery from "./sections/Gallery";
import CTA from "./sections/CTA";
import Footer from "./sections/Footer";

function App() {
  return (
    <main className="bg-zinc-950 text-white">
      <Navbar />
      <Hero />
      <WhyBruddas />
      <Reviews />
      <Services />
      <Team />
      <Gallery />
      <CTA />
      <Footer />
    </main>
  );
}

export default App;