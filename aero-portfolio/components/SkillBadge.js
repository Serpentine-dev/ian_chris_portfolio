import GlassCard from "./GlassCard";

// A skill card. Props: name, note
export default function SkillBadge({ name, note }) {
  return (
    <GlassCard hover className="p-5">
      <p className="text-xl font-extrabold">{name}</p>
      <p className="mt-1 text-sm font-medium text-ink/70">{note}</p>
    </GlassCard>
  );
}
