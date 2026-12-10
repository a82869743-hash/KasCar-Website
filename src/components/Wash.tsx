import ScrollSequence from "./ScrollSequence";

/** "Scroll to wash it" — the jet sweeps the mud off as you scroll. */
export default function Wash() {
  return (
    <ScrollSequence
      id="wash"
      name="V2-wash-spray"
      length={4}
      overlay={<div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-black/40" />}
      captions={[
        {
          from: 0,
          to: 0.62,
          className: "bottom-[10%] left-[6%]",
          content: (
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.3em] text-flame">The KasCar wash</p>
              <h2 className="mt-3 font-display text-[15vw] uppercase leading-[0.85] md:text-[8vw]">
                Scroll to
                <br />
                <span className="text-flame">wash it.</span>
              </h2>
            </div>
          ),
        },
        {
          from: 0.62,
          to: 1,
          className: "bottom-[10%] left-[6%] max-w-2xl",
          content: (
            <div>
              <h2 className="font-display text-[15vw] uppercase leading-[0.85] md:text-[8vw]">
                Mud in.
                <br />
                <span className="text-flame">Mirror out.</span>
              </h2>
              <p className="mt-4 max-w-md text-white/70">
                Touchless pre-wash, filtered soft water and pH-neutral shampoo. No swirl marks, no water spots — ever.
              </p>
            </div>
          ),
        },
      ]}
    />
  );
}
