import { useEffect, useState } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import Loader from "./components/Loader";
import Nav from "./components/Nav";
import Footer from "./components/Footer";
import { ContactDock, ProgressLine } from "./components/Chrome";
import Home from "./pages/Home";
import ServicesPage from "./pages/ServicesPage";
import ServiceDetail from "./pages/ServiceDetail";
import Gallery from "./pages/Gallery";
import About from "./pages/About";
import Franchise from "./pages/Franchise";
import Contact from "./pages/Contact";
import NotFound from "./pages/NotFound";
import { initSmoothScroll, ScrollTrigger } from "./lib/smooth";
import { useReveals } from "./lib/useReveals";

export default function App() {
  const [ready, setReady] = useState(false);
  const { pathname } = useLocation();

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

  // new page: start at the top and re-measure scroll animations
  useEffect(() => {
    if (!ready) return;
    initSmoothScroll().scrollTo(0, { immediate: true, force: true });
    window.scrollTo(0, 0);
    const id = requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => cancelAnimationFrame(id);
  }, [pathname, ready]);

  useReveals(ready, pathname);

  return (
    <>
      {!ready && <Loader onDone={() => setReady(true)} />}
      {ready && <ProgressLine />}
      <Nav visible={ready} />
      <main key={pathname}>
        <div id="top" />
        <Routes>
          <Route path="/" element={<Home ready={ready} />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/services/:slug" element={<ServiceDetail />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/about" element={<About />} />
          <Route path="/franchise" element={<Franchise />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
      <ContactDock visible={ready} />
    </>
  );
}
