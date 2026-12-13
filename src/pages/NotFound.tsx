import { Button, Title, usePageTitle } from "../components/ui";

export default function NotFound() {
  usePageTitle("Page not found");
  return (
    <section className="hex-bg flex min-h-[80svh] flex-col items-start justify-center bg-black px-[5vw] pt-32">
      <p className="font-mono text-xs uppercase tracking-[0.3em] text-flame">404</p>
      <Title as="h1" className="mt-3 text-[16vw] md:text-[8vw]" lines={["Wrong turn.", <span className="text-flame">Let's go back.</span>]} />
      <div className="mt-10"><Button link="/">Home</Button></div>
    </section>
  );
}
