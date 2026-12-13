import { useState, type FormEvent } from "react";
import ScrollSequence from "./ScrollSequence";
import { Button, Kicker, Title } from "./ui";
import { site, timeSlots, waLink } from "../config/site";
import { services } from "../config/services";

const SERVICES = [...services.map((s) => s.title), "Not sure — need advice"];

export function BookingForm({ preset }: { preset?: string }) {
  const [sent, setSent] = useState(false);
  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
    const msg = [
      "Hi KasCar! I'd like to book a detail.",
      "",
      `Name: ${d.name}`,
      `Phone: ${d.phone}`,
      `Car: ${d.car || "-"}`,
      `Service: ${d.service}`,
      `Pick & drop: ${d.pickup ? "Yes please" : "No"}`,
      `Preferred date: ${d.date || "Flexible"}`,
      `Time: ${d.slot}`,
      d.note ? `Note: ${d.note}` : "",
    ].join("\n");
    window.open(waLink(msg), "_blank");
    setSent(true);
  };
  const field = "w-full rounded-xl border border-line bg-black/60 px-4 py-3.5 text-white placeholder:text-white/30 outline-none transition focus:border-flame";
  return (
    <form onSubmit={submit} data-reveal className="grid gap-4 rounded-3xl border border-line bg-coal/80 p-7 backdrop-blur-xl md:p-9">
      <div className="grid gap-4 sm:grid-cols-2">
        <input name="name" required placeholder="Your name" className={field} autoComplete="name" />
        <input name="phone" required type="tel" placeholder="Phone number" className={field} autoComplete="tel" />
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <input name="car" placeholder="Car (e.g. Hyundai Creta)" className={field} />
        <input name="date" type="date" className={`${field} [color-scheme:dark]`} />
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <select name="service" aria-label="Service" className={field} defaultValue={preset ?? SERVICES[0]}>
          {SERVICES.map((s) => (
            <option key={s}>{s}</option>
          ))}
        </select>
        <select name="slot" aria-label="Preferred time" className={field} defaultValue={timeSlots[0]}>
          {timeSlots.map((t) => (
            <option key={t}>{t}</option>
          ))}
        </select>
      </div>
      <label className="flex items-center gap-3 text-sm text-white/70">
        <input type="checkbox" name="pickup" className="h-4 w-4 accent-[#ff7a00]" /> I'd like pick & drop
      </label>
      <textarea name="note" rows={3} placeholder="Anything we should know?" className={field} />
      <Button type="submit" className="justify-center">Send on WhatsApp</Button>
      <p className="text-center font-mono text-[10px] uppercase tracking-widest text-mute">
        {sent ? "WhatsApp opened — hit send and we'll confirm your slot." : "Opens WhatsApp with your details filled in"}
      </p>
    </form>
  );
}

/** Garage door opens, the car rolls out, then you book. */
export default function Finale() {
  return (
    <>
      <ScrollSequence
        name="V5-door-exit"
        startFrame={14}
        length={3.5}
        overlay={<div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/40" />}
        captions={[
          {
            from: 0,
            to: 0.55,
            className: "bottom-[10%] left-[6%]",
            content: (
              <p className="font-display text-[15vw] uppercase leading-[0.85] md:text-[8vw]">
                Door up.
                <br />
                <span className="text-flame">Gone.</span>
              </p>
            ),
          },
          {
            from: 0.55,
            to: 1,
            className: "bottom-[10%] left-[6%]",
            content: (
              <p className="font-display text-[15vw] uppercase leading-[0.85] md:text-[8vw]">
                Keys back.
                <br />
                <span className="text-flame">Jaws drop.</span>
              </p>
            ),
          },
        ]}
      />

      <section id="book" className="relative overflow-hidden px-[5vw] py-20 md:py-28">
        <img src="/img/B6-golden-hour.webp" alt="" className="absolute inset-0 h-full w-full object-cover" loading="lazy" />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/85 to-black/40" />
        <div className="relative grid items-center gap-14 lg:grid-cols-2">
          <div>
            <Kicker>Book your detail</Kicker>
            <Title className="mt-3 text-[15vw] md:text-[8vw]" lines={["Your turn", <span className="text-flame">to shine.</span>]} />
            <p data-reveal className="mt-6 max-w-md text-white/70">
              Tell us about your car — we'll get back to you with a slot and a quote. Pick & drop available.
            </p>
            <dl data-reveal className="mt-10 grid max-w-md gap-3 font-mono text-sm">
              <div className="flex justify-between border-b border-white/10 pb-3"><dt className="text-mute">Phone</dt><dd>{site.phone}</dd></div>
              <div className="flex justify-between border-b border-white/10 pb-3"><dt className="text-mute">Email</dt><dd>{site.email}</dd></div>
              <div className="flex justify-between border-b border-white/10 pb-3"><dt className="text-mute">Studio</dt><dd className="text-right">{site.address}</dd></div>
            </dl>
          </div>
          <BookingForm />
        </div>
      </section>
    </>
  );
}
