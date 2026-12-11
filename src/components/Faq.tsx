import { useState } from "react";
import { Kicker, Title } from "./ui";
import { faqs, waLink } from "../config/site";

/** Last doubts before the booking form. */
export default function Faq() {
  const [open, setOpen] = useState(0);
  return (
    <section id="faq" className="relative bg-black px-[5vw] py-20 md:py-28">
      <div className="grid gap-14 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <Kicker>FAQ</Kicker>
          <Title className="mt-3 text-[13vw] md:text-[6vw]" lines={["Good", <span className="text-flame">questions.</span>]} />
          <p data-reveal className="mt-6 max-w-sm text-white/60">
            Something else on your mind?{" "}
            <a href={waLink("Hi KasCar! I have a question.")} target="_blank" rel="noreferrer" className="text-flame underline-offset-4 hover:underline">
              Ask us on WhatsApp
            </a>
            .
          </p>
        </div>
        <div className="border-t border-line">
          {faqs.map((f, i) => {
            const on = open === i;
            return (
              <div key={f.q} data-reveal className="border-b border-line">
                <button
                  onClick={() => setOpen(on ? -1 : i)}
                  aria-expanded={on}
                  className="flex w-full items-center justify-between gap-6 py-6 text-left"
                >
                  <span className={`font-display text-2xl uppercase transition-colors md:text-3xl ${on ? "text-flame" : ""}`}>{f.q}</span>
                  <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-full border text-lg transition-all duration-300 ${on ? "rotate-45 border-flame bg-flame text-black" : "border-line"}`}>+</span>
                </button>
                <div className={`grid transition-[grid-template-rows] duration-500 ease-out ${on ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
                  <div className="overflow-hidden">
                    <p className="max-w-xl pb-6 text-white/65">{f.a}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
