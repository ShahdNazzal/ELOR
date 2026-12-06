import { About } from "@/components/About";
import { Contact } from "@/components/Contact";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { MusicPlayer } from "@/components/MusicPlayer";
import { Portfolio } from "@/components/Portfolio";
import { Services } from "@/components/Services";
import { SmoothScroll } from "@/components/SmoothScroll";
import { WhyElor } from "@/components/WhyElor";

export default function Home() {
  return (
    <>
      <a href="#about" className="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-[100] focus:rounded focus:bg-ink focus:px-4 focus:py-2 focus:text-ivory">
        تخطّي إلى المحتوى
      </a>
      <SmoothScroll />
      <Header />
      <main>
        <Hero />
        <About />
        <Services />
        <Portfolio />
        <WhyElor />
        <Contact />
      </main>
      <MusicPlayer />
    </>
  );
}
