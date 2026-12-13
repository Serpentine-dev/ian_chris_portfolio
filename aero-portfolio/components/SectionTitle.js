import Orb from "./Orb";

// A heading with an optional subtitle.
// Props: title, subtitle, level ("page" = big h1, "section" = smaller h2), orb (aqua | leaf)
export default function SectionTitle({ title, subtitle, level = "page", orb }) {
  const isPage = level === "page";
  const Tag = isPage ? "h1" : "h2";
  const size = isPage ? "text-4xl sm:text-5xl" : "text-2xl sm:text-3xl";

  return (
    <div className={isPage ? "pt-14" : "pt-12"}>
      <Tag
        className={`font-extrabold text-ink [text-shadow:0_2px_0_rgba(255,255,255,0.8),0_6px_18px_rgba(25,181,232,0.35)] dark:[text-shadow:0_2px_14px_rgba(25,181,232,0.6)] ${size}`}
      >
        {orb && <Orb tone={orb} />}
        {title}
      </Tag>
      {subtitle && <p className="mt-2 text-lg font-medium text-ink/75">{subtitle}</p>}
    </div>
  );
}
