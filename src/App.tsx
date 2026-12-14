import { lazy, Suspense, useEffect, useState } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import Loader from "./components/Loader";
import Nav from "./components/Nav";
import Footer from "./components/Footer";
import { ContactDock, ProgressLine } from "./components/Chrome";
import Home from "./pages/Home";
import { pageImports, warmPage } from "./lib/routes";
import { PAGES } from "./components/Nav";
const ServicesPage = lazy(pageImports.services);
const ServiceDetail = lazy(pageImports.service);
const Gallery = lazy(pageImports.gallery);
const About = lazy(pageImports.about);
const Franchise = lazy(pageImports.franchise);
const Contact = lazy(pageImports.contact);
const NotFound = lazy(pageImports.notFound);
const CustomizePage = lazy(pageImports.customize);
const BlogPage = lazy(pageImports.blog);
const BlogPost = lazy(pageImports.post);
import { initSmoothScroll, ScrollTrigger } from "./lib/smooth";
import { useReveals } from "./lib/useReveals";
import { markSiteReady } from "./lib/frames";
import { useSeo } from "./lib/useSeo";

/** Registers scroll reveals once the (possibly lazy-loaded) page has actually mounted. */
function Reveals({ ready, path }: { ready: boolean; path: string }) {
  useReveals(ready, path);
  return null;
}

export default function App() {
  const [ready, setReady] = useState(false);
  const { pathname } = useLocation();
  useSeo(pathname);

  useEffect(() => {
    window.scrollTo(0, 0);
    const lenis = initSmoothScroll();
    lenis.scrollTo(0, { immediate: true, force: true });
    lenis.stop();
  }, []);

  useEffect(() => {
    if (!ready) return;
    markSiteReady();
    const lenis = initSmoothScroll();
    lenis.scrollTo(0, { immediate: true, force: true });
    lenis.start();
    ScrollTrigger.refresh();
    // once the first page is up, quietly fetch the other pages (code + hero) so clicks open instantly
    const slow = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    if (slow) return;
    const idle = (window as Window & { requestIdleCallback?: (f: () => void) => number }).requestIdleCallback ?? ((f: () => void) => window.setTimeout(f, 1500));
    const t = window.setTimeout(() => idle(() => PAGES.forEach(([to]) => warmPage(to))), 2500);
    return () => window.clearTimeout(t);
  }, [ready]);

  // new page: start at the top and re-measure scroll animations
  useEffect(() => {
    if (!ready) return;
    initSmoothScroll().scrollTo(0, { immediate: true, force: true });
    window.scrollTo(0, 0);
    const id = requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => cancelAnimationFrame(id);
  }, [pathname, ready]);


  return (
    <>
      {!ready && <Loader onDone={() => setReady(true)} />}
      {ready && <ProgressLine />}
      <Nav visible={ready} />
      <main key={pathname}>
        <div id="top" />
        <Suspense fallback={<div className="min-h-screen bg-black" />}>
        <Routes>
          <Route path="/" element={<><Home ready={ready} /><Reveals ready={ready} path={pathname} /></>} />
          <Route path="/services" element={<><ServicesPage /><Reveals ready={ready} path={pathname} /></>} />
          <Route path="/services/:slug" element={<><ServiceDetail /><Reveals ready={ready} path={pathname} /></>} />
          <Route path="/gallery" element={<><Gallery /><Reveals ready={ready} path={pathname} /></>} />
          <Route path="/about" element={<><About /><Reveals ready={ready} path={pathname} /></>} />
          <Route path="/franchise" element={<><Franchise /><Reveals ready={ready} path={pathname} /></>} />
          <Route path="/customize" element={<><CustomizePage /><Reveals ready={ready} path={pathname} /></>} />
          <Route path="/blog" element={<><BlogPage /><Reveals ready={ready} path={pathname} /></>} />
          <Route path="/blog/:slug" element={<><BlogPost /><Reveals ready={ready} path={pathname} /></>} />
          <Route path="/contact" element={<><Contact /><Reveals ready={ready} path={pathname} /></>} />
          <Route path="*" element={<><NotFound /><Reveals ready={ready} path={pathname} /></>} />
        </Routes>
        </Suspense>
      </main>
      <Footer />
      <ContactDock visible={ready} />
    </>
  );
}
