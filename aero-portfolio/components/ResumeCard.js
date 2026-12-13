import AeroButton from "./AeroButton";
import GlassCard from "./GlassCard";

// View / download buttons for the resume PDF. Props: resume (see data/resume.js)
export default function ResumeCard({ resume }) {
  return (
    <GlassCard className="mt-5 max-w-3xl p-6">
      <h3 className="text-2xl font-extrabold">{resume.title}</h3>
      <p className="mt-1 font-medium text-ink/75">{resume.note}</p>
      <div className="mt-4 flex flex-wrap gap-3">
        <AeroButton href={resume.file}>View resume</AeroButton>
        <AeroButton href={resume.file} variant="leaf" download>
          Download PDF
        </AeroButton>
      </div>
    </GlassCard>
  );
}
