// Each entry is: left position, size, then "rise" animation (duration, delay).
// Full class names are written out so Tailwind can find them.
const bubbles = [
  "left-[6%] size-[46px] animate-[rise_17s_linear_0s_infinite_backwards]",
  "left-[14%] size-[90px] animate-[rise_24s_linear_5s_infinite_backwards]",
  "left-[23%] size-[30px] animate-[rise_14s_linear_9s_infinite_backwards]",
  "left-[34%] size-[64px] animate-[rise_21s_linear_2s_infinite_backwards]",
  "left-[45%] size-[38px] animate-[rise_16s_linear_11s_infinite_backwards]",
  "left-[56%] size-[110px] animate-[rise_28s_linear_7s_infinite_backwards]",
  "left-[66%] size-[52px] animate-[rise_19s_linear_3s_infinite_backwards]",
  "left-[75%] size-[26px] animate-[rise_13s_linear_12s_infinite_backwards]",
  "left-[83%] size-[76px] animate-[rise_23s_linear_6s_infinite_backwards]",
  "left-[92%] size-[42px] animate-[rise_18s_linear_1s_infinite_backwards]",
];

// Decorative floating soap bubbles behind the page
export default function Bubbles() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      {bubbles.map((position) => (
        <span
          key={position}
          className={`absolute -bottom-[120px] rounded-full border border-white/70 bg-[radial-gradient(circle_at_30%_28%,rgba(255,255,255,0.95)_0_12%,transparent_30%),radial-gradient(circle_at_50%_55%,rgba(255,255,255,0.05)_55%,rgba(255,255,255,0.55)_100%)] opacity-0 shadow-[inset_0_-6px_14px_rgba(25,181,232,0.25),0_4px_14px_rgba(25,181,232,0.2)] motion-reduce:animate-none ${position}`}
        />
      ))}
    </div>
  );
}
