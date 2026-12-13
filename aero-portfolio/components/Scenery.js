// Position, size and "drift" animation (duration, delay) of each cloud
const clouds = [
  "top-[7%] h-[120px] w-[420px] animate-[drift_130s_linear_-20s_infinite]",
  "top-[20%] h-[90px] w-[300px] animate-[drift_100s_linear_-70s_infinite]",
  "top-[36%] h-[140px] w-[520px] animate-[drift_160s_linear_-110s_infinite]",
  "top-[13%] h-[70px] w-[240px] animate-[drift_85s_linear_-40s_infinite]",
];

// Frutiger Aero scenery behind everything: sun, light rays, clouds and grassy hills.
// Colors come from the theme tokens, so it turns into a night scene in dark mode.
export default function Scenery() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <div className="absolute -top-[22rem] -left-[16rem] size-[46rem] rounded-full bg-[radial-gradient(circle,var(--color-sun)_0%,var(--color-sun-mid)_32%,transparent_66%)]" />

      <div className="absolute -top-[10%] -left-[6%] h-screen w-[80vw] animate-[shimmer_9s_ease-in-out_infinite] bg-[conic-gradient(from_195deg_at_6%_0%,transparent_0deg,var(--color-ray)_7deg,transparent_15deg,var(--color-ray)_24deg,transparent_33deg,var(--color-ray)_45deg,transparent_58deg,var(--color-ray)_70deg,transparent_82deg)] blur-[3px] motion-reduce:animate-none" />

      {clouds.map((cloud) => (
        <span
          key={cloud}
          className={`absolute left-0 rounded-full bg-[radial-gradient(ellipse_at_30%_60%,var(--color-cloud),transparent_62%),radial-gradient(ellipse_at_68%_45%,var(--color-cloud),transparent_60%)] opacity-90 blur-[5px] motion-reduce:animate-none ${cloud}`}
        />
      ))}

      <svg
        viewBox="0 0 1440 320"
        preserveAspectRatio="none"
        className="absolute bottom-0 left-0 h-[28vh] min-h-[170px] w-full"
      >
        <defs>
          <linearGradient id="hillBack" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" className="[stop-color:var(--color-hill-back-top)]" />
            <stop offset="1" className="[stop-color:var(--color-hill-back-bottom)]" />
          </linearGradient>
          <linearGradient id="hillFront" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" className="[stop-color:var(--color-hill-front-top)]" />
            <stop offset="1" className="[stop-color:var(--color-hill-front-bottom)]" />
          </linearGradient>
          <linearGradient id="hillShine" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#fff" stopOpacity="0.45" />
            <stop offset="1" stopColor="#fff" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path
          d="M0,190 C240,110 480,150 720,180 C960,210 1200,110 1440,160 L1440,320 L0,320 Z"
          fill="url(#hillBack)"
        />
        <path
          d="M0,190 C240,110 480,150 720,180 C960,210 1200,110 1440,160 L1440,215 C1200,165 960,265 720,235 C480,205 240,165 0,245 Z"
          fill="url(#hillShine)"
        />
        <path
          d="M0,262 C300,200 560,252 820,236 C1080,220 1250,176 1440,232 L1440,320 L0,320 Z"
          fill="url(#hillFront)"
        />
        <path
          d="M0,262 C300,200 560,252 820,236 C1080,220 1250,176 1440,232 L1440,262 C1250,212 1080,256 820,272 C560,288 300,236 0,296 Z"
          fill="url(#hillShine)"
          opacity="0.7"
        />
      </svg>
    </div>
  );
}
