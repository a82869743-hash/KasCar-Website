import { useState, type FormEvent } from "react";
import ScrollSequence from "./ScrollSequence";
import { Button } from "./ui";
import { site, timeSlots } from "../config/site";
import { PHONE_HINT, PHONE_PATTERN, sendBooking } from "../lib/booking";
import { services } from "../config/services";

const SERVICES = [...services.map((s) => s.title), "Not sure — need advice"];

export function BookingForm({ preset }: { preset?: string }) {
  const [sent, setSent] = useState<string | null>(null);
  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
    const date = d.date ? new Date(d.date + "T00:00:00").toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "short", year: "numeric" }) : "Flexible";
    setSent(
      sendBooking("New booking request", [
        ["Name", d.name],
        ["Phone", d.phone],
        ["Car", d.car],
        ["Service", d.service],
        ["Preferred date", date],
        ["Time", d.slot],
        ["Pick & drop", d.pickup ? "Yes please" : "No"],
        ["Note", d.note],
      ]),
    );
  };
  const field = "w-full rounded-xl border border-line bg-black/60 px-4 py-3.5 text-white placeholder:text-white/30 outline-none transition focus:border-flame";
  return (
    <form onSubmit={submit} data-reveal className="grid gap-4 rounded-3xl border border-line bg-coal/95 p-7 md:p-9">
      <div className="grid gap-4 sm:grid-cols-2">
        <input name="name" required placeholder="Your name" className={field} autoComplete="name" />
        <input name="phone" required type="tel" inputMode="tel" pattern={PHONE_PATTERN} title={PHONE_HINT} placeholder="Mobile number" className={field} autoComplete="tel" />
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <input name="car" placeholder="Car (e.g. Hyundai Creta)" className={field} />
        <input name="date" type="date" min={new Date().toISOString().slice(0, 10)} aria-label="Preferred date" className={`${field} [color-scheme:dark]`} />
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
        {sent ? (
          <>WhatsApp opened. Tap send and we'll confirm your slot. Didn't open? <a href={sent} target="_blank" rel="noreferrer" className="text-flame underline">Tap here</a></>
        ) : (
          `Goes straight to KasCar on WhatsApp · ${site.phone}`
        )}
      </p>
    </form>
  );
}

const VEHICLES = ["Hatchback", "Sedan", "SUV", "Luxury"];
const PACKAGES = [
  { title: "Paint Protection Film", sub: "Clear, self-healing" },
  { title: "Ceramic Coating", sub: "Glass-like gloss" },
  { title: "Graphene Coating", sub: "Next-gen, fewer water spots" },
  { title: "Heat Control Film", sub: "Cooler cabin, UV block" },
  { title: "Colour PPF", sub: "New colour + protection" },
  { title: "Customisation", sub: "Make it yours" },
];
const MORE = services.map((s) => s.title).filter((t) => !PACKAGES.some((p) => p.title === t));

const days = () =>
  Array.from({ length: 7 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() + i);
    return {
      top: i === 0 ? "Today" : i === 1 ? "Tmrw" : d.toLocaleDateString("en-IN", { weekday: "short" }),
      num: d.getDate(),
      full: d.toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "short" }),
    };
  });

/** "Pick it. Book it.": vehicle, package, day and time as taps; WhatsApp does the rest. */
function BookingStudio() {
  const [veh, setVeh] = useState(1);
  const [pkg, setPkg] = useState(PACKAGES[0].title);
  const [day, setDay] = useState(1);
  const [slot, setSlot] = useState(0);
  const [pickup, setPickup] = useState(false);
  const [sent, setSent] = useState<string | null>(null);
  const DAYS = days();

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
    setSent(
      sendBooking("New booking request", [
        ["Name", d.name],
        ["Phone", d.phone],
        ["Vehicle", `${VEHICLES[veh]}${d.car ? ` · ${d.car}` : ""}`],
        ["Service", pkg],
        ["Day", DAYS[day].full],
        ["Time", timeSlots[slot]],
        ["Pick & drop", pickup ? "Yes please" : "No"],
        ["Note", d.note],
      ]),
    );
  };

  const label = "font-mono text-[10px] uppercase tracking-[0.3em] text-white/45";
  const chip = (on: boolean) =>
    `rounded-lg border px-3 py-2.5 text-sm transition-all duration-300 ${on ? "border-white bg-white font-semibold text-black" : "border-white/10 bg-white/[0.03] text-white/75 hover:border-white/35 hover:text-white"}`;
  const field = "w-full rounded-lg border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-white placeholder:text-white/30 outline-none transition focus:border-flame";

  return (
    <section id="book" className="relative overflow-hidden bg-black">
      {/* the car, right side */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[42vh] lg:inset-y-0 lg:left-[38%] lg:h-auto">
        <img src="/img/build/paint-chrome.webp" alt="" className="absolute inset-0 h-full w-full object-cover object-[60%_50%] [mask-image:linear-gradient(to_right,transparent,#000_22%)]" loading="lazy" />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-black/70" />
      </div>
      <div className="pointer-events-none absolute inset-y-0 left-0 hidden w-[55%] bg-gradient-to-r from-black via-black/90 to-transparent lg:block" />

      <div className="relative px-[5vw] pb-16 pt-[30vh] lg:min-h-screen lg:py-24">
        <form onSubmit={submit} className="relative max-w-[560px]">
          <p className="font-mono text-[10px] uppercase tracking-[0.35em] text-flame">Book your detail · {site.hoursShort}, open daily</p>
          <h2 className="mt-2 font-display text-[15vw] uppercase leading-[0.85] md:text-[6vw]">
            Pick it. <span className="text-flame">Book it.</span>
          </h2>

          <p className={`${label} mt-8`}>01 · Your car</p>
          <div className="mt-2.5 grid grid-cols-4 gap-1.5 rounded-xl border border-white/10 p-1">
            {VEHICLES.map((v, i) => (
              <button type="button" key={v} onClick={() => setVeh(i)} aria-pressed={veh === i} className={`rounded-lg py-2.5 text-xs font-semibold uppercase tracking-wider transition-all duration-300 sm:text-sm ${veh === i ? "bg-white text-black" : "text-white/60 hover:text-white"}`}>
                {v}
              </button>
            ))}
          </div>

          <p className={`${label} mt-6`}>02 · Package</p>
          <div className="mt-2.5 grid grid-cols-2 gap-1.5 sm:grid-cols-3">
            {PACKAGES.map((p) => (
              <button type="button" key={p.title} onClick={() => setPkg(p.title)} aria-pressed={pkg === p.title} className={`${chip(pkg === p.title)} text-left`}>
                <span className="block text-[13px] leading-tight">{p.title}</span>
                <span className={`mt-1 block text-[10px] leading-tight ${pkg === p.title ? "text-black/55" : "text-white/40"}`}>{p.sub}</span>
              </button>
            ))}
          </div>
          <select aria-label="Other services" value={MORE.includes(pkg) ? pkg : ""} onChange={(e) => e.target.value && setPkg(e.target.value)} className={`${field} mt-1.5 py-2.5 text-white/70`}>
            <option value="">More services…</option>
            {MORE.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>

          <p className={`${label} mt-6`}>03 · Day & time</p>
          <div className="-mx-[5vw] mt-2.5 flex gap-1.5 overflow-x-auto px-[5vw] [scrollbar-width:none] sm:mx-0 sm:grid sm:grid-cols-7 sm:px-0">
            {DAYS.map((d, i) => (
              <button type="button" key={i} onClick={() => setDay(i)} aria-pressed={day === i} className={`${chip(day === i)} min-w-[56px] shrink-0 px-2 text-center`}>
                <span className={`block font-mono text-[9px] uppercase tracking-widest ${day === i ? "text-black/55" : "text-white/40"}`}>{d.top}</span>
                <span className="block font-display text-xl leading-tight">{d.num}</span>
              </button>
            ))}
          </div>
          <div className="mt-1.5 grid grid-cols-3 gap-1.5">
            {timeSlots.map((t, i) => (
              <button type="button" key={t} onClick={() => setSlot(i)} aria-pressed={slot === i} className={`${chip(slot === i)} px-2 text-xs`}>
                {t}
              </button>
            ))}
          </div>

          <p className={`${label} mt-6`}>04 · You</p>
          <div className="mt-2.5 grid gap-1.5 sm:grid-cols-2">
            <input name="name" required placeholder="Your name" className={field} autoComplete="name" />
            <input name="phone" required type="tel" inputMode="tel" pattern={PHONE_PATTERN} title={PHONE_HINT} placeholder="Mobile number" className={field} autoComplete="tel" />
          </div>
          <input name="car" placeholder="Model (optional, e.g. Hyundai Creta)" className={`${field} mt-1.5`} />
          <input name="note" placeholder="Anything we should know? (optional)" className={`${field} mt-1.5`} />
          <label className="mt-3 flex cursor-pointer items-center gap-3 text-sm text-white/70">
            <span className={`relative h-5 w-9 rounded-full transition-colors ${pickup ? "bg-flame" : "bg-white/15"}`}>
              <span className={`absolute top-0.5 h-4 w-4 rounded-full bg-white transition-all ${pickup ? "left-[18px]" : "left-0.5"}`} />
            </span>
            <input type="checkbox" className="sr-only" checked={pickup} onChange={(e) => setPickup(e.target.checked)} />
            Pick & drop from my place
          </label>

          {/* summary + book */}
          <div className="mt-7 border-t border-white/10 pt-5">
            <p className={label}>Your booking</p>
            <p className="mt-2 font-display text-2xl uppercase leading-tight md:text-3xl">
              {pkg} <span className="text-flame">·</span> {VEHICLES[veh]}
            </p>
            <p className="mt-1 font-mono text-xs uppercase tracking-[0.2em] text-white/55">
              {DAYS[day].full} · {timeSlots[slot]}
              {pickup ? " · Pick & drop" : ""}
            </p>
            <button type="submit" className="mt-5 flex w-full items-center justify-center gap-3 rounded-full bg-flame py-4 text-sm font-semibold uppercase tracking-wider text-black shadow-[0_10px_40px_-10px_rgba(255,122,0,.8)] transition hover:bg-white">
              Book on WhatsApp →
            </button>
            <p className="mt-3 text-center font-mono text-[10px] uppercase tracking-widest text-mute">
              {sent ? (
                <>WhatsApp opened. Tap send and we'll confirm your slot. Didn't open? <a href={sent} target="_blank" rel="noreferrer" className="text-flame underline">Tap here</a></>
              ) : (
                `Goes straight to KasCar on WhatsApp · or call ${site.phone}`
              )}
            </p>
          </div>
        </form>
      </div>
    </section>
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

      <BookingStudio />
    </>
  );
}
