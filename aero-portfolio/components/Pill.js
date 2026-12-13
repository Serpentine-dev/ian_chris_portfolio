const tones = {
  aqua: "bg-[linear-gradient(180deg,rgba(255,255,255,0.95),rgba(190,236,255,0.65))]",
  leaf: "bg-[linear-gradient(180deg,rgba(255,255,255,0.95),rgba(190,245,160,0.75))]",
};

// A small glossy tag. Props: tone (aqua | leaf), children
export default function Pill({ tone = "aqua", children }) {
  return (
    <span
      className={`inline-flex items-center rounded-full border border-white/90 px-3.5 py-1 text-xs font-semibold text-deep shadow-[0_2px_6px_rgba(11,58,83,0.12),inset_0_1px_0_#fff] ${tones[tone]}`}
    >
      {children}
    </span>
  );
}
