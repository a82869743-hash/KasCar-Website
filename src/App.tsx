import { useEffect, useState } from "react";
import Loader, { QuickLoader } from "./components/Loader";
import Nav from "./components/Nav";
import Hero from "./components/Hero";
import Story from "./components/Story";
import Services from "./components/Services";
import BeforeAfter from "./components/BeforeAfter";
import LookCloser from "./components/LookCloser";
import Ppf from "./components/Ppf";
import Reviews from "./components/Reviews";
import Packages from "./components/Packages";
import Process from "./components/Process";
import Faq from "./components/Faq";
import Finale from "./components/Finale";
import Visit from "./components/Visit";
import Footer from "./components/Footer";
import { ContactDock, ProgressLine } from "./components/Chrome";
import { initSmoothScroll, ScrollTrigger } from "./lib/smooth";
import { useReveals } from "./lib/useReveals";

// The full intro plays on the first visit; after that, a quick logo flash.
const SEEN_KEY = "kascar-intro-seen";
const seenBefore = (() => {
  try {
    return localStorage.getItem(SEEN_KEY) === "1";
  } catch {
    return false;
  }
})();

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
    try {
      localStorage.setItem(SEEN_KEY, "1");
    } catch {
      /* private mode */
    }
    const lenis = initSmoothScroll();
    lenis.scrollTo(0, { immediate: true, force: true });
    lenis.start();
    ScrollTrigger.refresh();
  }, [ready]);

  useReveals(ready);

  const done = () => setReady(true);

  return (
    <>
      {!ready && (seenBefore ? <QuickLoader onDone={done} /> : <Loader onDone={done} />)}
      {ready && <ProgressLine />}
      <Nav visible={ready} />
      <main>
        <div id="top" />
        {/* excite → show → prove → price → book */}
        <Hero />
        <Story />
        <Services />
        <BeforeAfter />
        <LookCloser />
        <Ppf />
        <Reviews />
        <Packages />
        <Process />
        <Faq />
        <Finale />
        <Visit />
      </main>
      <Footer />
      <ContactDock visible={ready} />
    </>
  );
}
