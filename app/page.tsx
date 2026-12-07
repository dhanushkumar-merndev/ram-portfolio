import Preloader from "@/components/Preloader";
import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Services from "@/components/Services";
import Showcase from "@/components/Showcase";
import Work from "@/components/Work";
import Approach from "@/components/Approach";
import Process from "@/components/Process";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import WhatsAppFab from "@/components/WhatsAppFab";

export default function Home() {
  return (
    <>
      <Preloader />
      <Nav />
      <main>
        <Hero />
        <About />
        <Services />
        <Showcase />
        <Work />
        <Approach />
        <Process />
        <Contact />
      </main>
      <Footer />
      <WhatsAppFab />
    </>
  );
}
