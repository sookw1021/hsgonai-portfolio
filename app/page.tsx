import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import SmpteDivider from "@/components/SmpteDivider";
import About from "@/components/About";
import Expertise from "@/components/Expertise";
import CurrentWork from "@/components/CurrentWork";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import Chatbot from "@/components/Chatbot";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <SmpteDivider />
        <About />
        <SmpteDivider />
        <Expertise />
        <SmpteDivider />
        <CurrentWork />
        <SmpteDivider />
        <Contact />
      </main>
      <Footer />
      <Chatbot />
    </>
  );
}
