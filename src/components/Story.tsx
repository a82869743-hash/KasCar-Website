import ScrollSequence from "./ScrollSequence";

const Stage = ({ n, title, accent, text }: { n: string; title: string; accent: string; text: string }) => (
  <div>
    <p className="font-mono text-xs uppercase tracking-[0.3em] text-flame">{n} / 04</p>
    <h2 className="mt-3 font-display text-[13vw] uppercase leading-[0.85] md:text-[7.5vw]">
      {title}
      <br />
      <span className="text-flame">{accent}</span>
    </h2>
    <p className="mt-4 max-w-sm text-sm text-white/70 md:text-base">{text}</p>
  </div>
);

/** Opening scroll story: the car gets detailed frame-by-frame as you scroll. */
export default function Story() {
  return (
    <ScrollSequence
      id="story"
      name="V1-detail-story"
      length={5}
      overlay={
        <>
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/60" />
          <div className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-black to-transparent" />
        </>
      }
      captions={[
        {
          from: 0,
          to: 0.2,
          className: "left-[6%] top-[16%] md:top-[18%]",
          content: (
            <div>
              <p className="font-display text-[15vw] uppercase leading-[0.82] md:text-[9vw]">
                Bring it
                <br />
                <span className="text-flame">dirty.</span>
              </p>
              <p className="mt-5 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.3em] text-white/60">
                <span className="inline-block h-8 w-px animate-pulse bg-flame" /> Scroll to detail it
              </p>
            </div>
          ),
        },
        {
          from: 0.2,
          to: 0.45,
          className: "bottom-[10%] left-[6%] md:bottom-[14%]",
          content: <Stage n="01" title="Snow" accent="foam." text="pH-neutral foam soaks in and lifts the grime off before a mitt ever touches your paint." />,
        },
        {
          from: 0.45,
          to: 0.72,
          className: "bottom-[10%] right-[6%] text-right md:bottom-[14%] [&_p]:ml-auto",
          content: <Stage n="02" title="Rinse &" accent="decon." text="High-pressure rinse, iron fallout remover and clay — every bonded speck, gone." />,
        },
        {
          from: 0.72,
          to: 0.9,
          className: "bottom-[10%] left-[6%] md:bottom-[14%]",
          content: <Stage n="03" title="Correct &" accent="polish." text="Machine polishing removes swirls and brings back the depth your paint had on day one." />,
        },
        {
          from: 0.9,
          to: 1,
          className: "bottom-[10%] right-[6%] text-right md:bottom-[14%] [&_p]:ml-auto",
          content: <Stage n="04" title="Leave" accent="glossy." text="Locked in with ceramic. Water beads, dirt slides off, the shine stays for years." />,
        },
      ]}
    />
  );
}
