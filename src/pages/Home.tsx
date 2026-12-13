import Hero from "../components/Hero";
import Story from "../components/Story";
import Services from "../components/Services";
import BeforeAfter from "../components/BeforeAfter";
import LookCloser from "../components/LookCloser";
import Ppf from "../components/Ppf";
import Process from "../components/Process";
import Faq from "../components/Faq";
import Finale from "../components/Finale";
import Visit from "../components/Visit";
import { usePageTitle } from "../components/ui";

export default function Home({ ready }: { ready: boolean }) {
  usePageTitle("");
  return (
    <>
      <Hero ready={ready} />
      <Story />
      <Services />
      <BeforeAfter />
      <LookCloser />
      <Ppf />
      <Process />
      <Faq />
      <Finale />
      <Visit />
    </>
  );
}
