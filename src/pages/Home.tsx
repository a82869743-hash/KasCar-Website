import Hero from "../components/Hero";
import Specialization from "../components/Specialization";
import BeforeAfter from "../components/BeforeAfter";
import Services from "../components/Services";
import Customize from "../components/Customize";
import LookCloser from "../components/LookCloser";
import Ppf from "../components/Ppf";
import Story from "../components/Story";
import Process from "../components/Process";
import Reviews from "../components/Reviews";
import Finale from "../components/Finale";
import Faq from "../components/Faq";
import Blog from "../components/Blog";
import Visit from "../components/Visit";
import { usePageTitle } from "../components/ui";

/** Home, in order: hero → specialization → swirls → services → customise → ceramic → colour PPF
 *  → car comes in (wash) → 4-step process → Google reviews → car goes out (+ booking) → FAQ → blog → directions; footer = end scene. */
export default function Home({ ready }: { ready: boolean }) {
  usePageTitle("");
  return (
    <>
      <Hero ready={ready} />
      <Specialization />
      <BeforeAfter />
      <Services />
      <Customize />
      <LookCloser />
      <Ppf />
      <Story />
      <Process />
      <Reviews />
      <Finale />
      <Faq />
      <Blog />
      <Visit />
    </>
  );
}
