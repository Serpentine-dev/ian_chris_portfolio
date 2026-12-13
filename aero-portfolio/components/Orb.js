const tones = {
  aqua: "bg-[radial-gradient(circle_at_32%_26%,#fff_0_13%,transparent_34%),radial-gradient(circle_at_50%_62%,#7fe0ff_0%,#19b5e8_55%,#0a7fb0_100%)] shadow-[0_2px_7px_rgba(14,143,196,0.55),inset_0_-3px_6px_rgba(0,50,90,0.35)]",
  leaf: "bg-[radial-gradient(circle_at_32%_26%,#fff_0_13%,transparent_34%),radial-gradient(circle_at_50%_62%,#c4f7a0_0%,#7ed957_55%,#3f9e25_100%)] shadow-[0_2px_7px_rgba(63,158,37,0.5),inset_0_-3px_6px_rgba(20,80,10,0.35)]",
};

// A tiny glass sphere used as a bullet next to headings. Props: tone (aqua | leaf)
export default function Orb({ tone = "aqua" }) {
  return (
    <span
      aria-hidden="true"
      className={`mr-[0.4em] inline-block size-[0.62em] rounded-full align-middle ${tones[tone]}`}
    />
  );
}
