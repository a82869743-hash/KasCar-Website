import { useEffect, useState } from "react";
import Loader from "./components/Loader";
import Nav from "./components/Nav";
import Story from "./components/Story";
import Hero from "./components/Hero";
import Process from "./components/Process";
import Services from "./components/Services";
import Wash from "./components/Wash";
import LookCloser from "./components/LookCloser";
import Visit from "./components/Visit";
import Ppf from "./components/Ppf";
import Packages from "./components/Packages";
import Reviews from "./components/Reviews";
import BeforeAfter from "./components/BeforeAfter";
import Finale from "./components/Finale";
import Footer from "./components/Footer";
import { initSmoothScroll, ScrollTrigger } from "./lib/smooth";
import { useReveals } from "./lib/useReveals";
import { waLink } from "./config/site";

export default function App() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
    const lenis = initSmoothScroll();
    lenis.scrollTo(0, { immediate: true, force: true });
    lenis.stop();
  }, []);

  useEffect(() => {
    if (!ready) return;
    const lenis = initSmoothScroll();
    lenis.scrollTo(0, { immediate: true, force: true });
    lenis.start();
    ScrollTrigger.refresh();
  }, [ready]);

  useReveals(ready);

  return (
    <>
      {!ready && <Loader onDone={() => setReady(true)} />}
      <Nav visible={ready} />
      <main>
        <div id="top" />
        <Hero />
        <Story />
        <Process />
        <Services />
        <Wash />
        <LookCloser />
        <Ppf />
        <Packages />
        <Reviews />
        <BeforeAfter />
        <Finale />
        <Visit />
      </main>
      <Footer />
      <a
        href={waLink("Hi KasCar! I'd like to know more about your detailing services.")}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat on WhatsApp"
        className={`fixed bottom-5 right-5 z-40 grid h-14 w-14 place-items-center rounded-full bg-[#25d366] text-white shadow-xl transition-all duration-500 hover:scale-110 ${ready ? "opacity-100" : "pointer-events-none opacity-0"}`}
      >
        <svg viewBox="0 0 24 24" width="28" height="28" fill="currentColor" aria-hidden>
          <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.6.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6a2.7 2.7 0 0 0 1.8-1.2 2.2 2.2 0 0 0 .1-1.3c0-.1-.2-.2-.4-.3z" />
        </svg>
      </a>
    </>
  );
}
