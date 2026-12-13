import GlassCard from "./GlassCard";
import SafeImage from "./SafeImage";

// Shows the certificate image and links to the full PDF. Props: certificate (see data/certificate.js)
export default function CertificateCard({ certificate }) {
  const { name, issuer, date, image, pdf } = certificate;

  return (
    <GlassCard className="mt-5 max-w-3xl p-6">
      <h3 className="text-2xl font-extrabold">{name}</h3>
      <p className="mt-1 text-sm font-medium text-ink/70">
        {issuer} · {date}
      </p>
      <a href={pdf} target="_blank" rel="noreferrer" className="mt-4 block">
        <SafeImage
          src={image}
          fallback="/certificate-placeholder.svg"
          alt={`${name} certificate from ${issuer}`}
          className="h-auto w-full rounded-xl border border-white/80 shadow-md transition hover:opacity-90"
        />
      </a>
      <p className="mt-2 text-xs font-medium text-ink/60">Click the certificate to open the full PDF.</p>
    </GlassCard>
  );
}
