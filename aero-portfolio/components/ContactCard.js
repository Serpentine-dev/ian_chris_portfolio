import AeroButton from "./AeroButton";
import GlassCard from "./GlassCard";

// One way to contact me. Props: title, value, href, cta, variant
export default function ContactCard({ title, value, href, cta, variant }) {
  return (
    <GlassCard hover className="flex flex-col items-start gap-2 p-6">
      <h3 className="text-2xl font-extrabold">{title}</h3>
      <p className="font-medium break-all text-ink/75">{value}</p>
      {href ? (
        <AeroButton href={href} variant={variant} size="sm" className="mt-2">
          {cta}
        </AeroButton>
      ) : null}
    </GlassCard>
  );
}
