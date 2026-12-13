import GlassCard from "./GlassCard";

// One of the quick highlight cards on the home page. Props: label, sub
export default function StatCard({ label, sub }) {
  return (
    <GlassCard className="p-5 text-center">
      <p className="text-xl font-extrabold">{label}</p>
      <p className="text-sm font-medium text-ink/70">{sub}</p>
    </GlassCard>
  );
}
