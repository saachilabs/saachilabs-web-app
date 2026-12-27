import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import TechCurrent from "@/components/TechCurrent";
import StreamLine from "@/components/StreamLine";
import Services from "@/components/Services";
import WaveDivider from "@/components/WaveDivider";
import Products from "@/components/Products";
import Process from "@/components/Process";
import Surface from "@/components/Surface";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <TechCurrent />
        <StreamLine>
          <Services />
          <WaveDivider top="#ffffff" bottom="#f5f9fc" />
          <Products />
          <WaveDivider top="#f5f9fc" bottom="#ffffff" />
          <Process />
          <WaveDivider top="#ffffff" bottom="#f5f9fc" />
          <Surface />
        </StreamLine>
        <Contact />
      </main>
    </>
  );
}
