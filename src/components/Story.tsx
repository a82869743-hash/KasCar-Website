import ScrollSequence from "./ScrollSequence";

const Stage = ({ n, title, accent, text }: { n: string; title: string; accent: string; text: string }) => (
  <div>
    <p className="font-mono text-xs uppercase tracking-[0.3em] text-flame">{n} / 05</p>
    <h2 className="mt-3 font-display text-[13vw] uppercase leading-[0.85] md:text-[7.5vw]">
      {title}
      <br />
      <span className="text-flame">{accent}</span>
    </h2>
    <p className="mt-4 max-w-sm text-sm text-white/70 md:text-base">{text}</p>
  </div>
);

/**
 * Opening scroll story: the studio jet wash blasts the mud off (wash video),
 * then cuts to the side view already in snow foam and finishes glossy (detail video).
 */
export default function Story() {
  return (
    <ScrollSequence
      id="story"
      segments={[
        { name: "V2-wash-spray" },
        { name: "V1-detail-story", start: 30 },
      ]}
      length={6.5}
      overlay={
        <>
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/60" />
          <div className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-black to-transparent" />
        </>
      }
      captions={[
        {
          from: 0,
          to: 0.12,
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
          from: 0.12,
          to: 0.56,
          className: "bottom-[10%] left-[6%] md:bottom-[14%]",
          content: <Stage n="01" title="Jet" accent="wash." text="Touchless pre-wash and a high-pressure jet blast the mud off before a mitt ever touches your paint." />,
        },
        {
          from: 0.6,
          to: 0.7,
          className: "bottom-[10%] right-[6%] text-right md:bottom-[14%] [&_p]:ml-auto",
          content: <Stage n="02" title="Snow" accent="foam." text="pH-neutral foam soaks in and lifts the fine grime that's left." />,
        },
        {
          from: 0.7,
          to: 0.82,
          className: "bottom-[10%] left-[6%] md:bottom-[14%]",
          content: <Stage n="03" title="Rinse &" accent="decon." text="Filtered soft-water rinse, iron remover and clay — every bonded speck, gone." />,
        },
        {
          from: 0.82,
          to: 0.92,
          className: "bottom-[10%] right-[6%] text-right md:bottom-[14%] [&_p]:ml-auto",
          content: <Stage n="04" title="Correct &" accent="polish." text="Machine polishing removes swirls and brings back the depth your paint had on day one." />,
        },
        {
          from: 0.92,
          to: 1,
          className: "bottom-[10%] left-[6%] md:bottom-[14%]",
          content: <Stage n="05" title="Leave" accent="glossy." text="Locked in with ceramic. Water beads, dirt slides off, the shine stays for years." />,
        },
      ]}
    />
  );
}
