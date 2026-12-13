import AeroButton from "./AeroButton";
import GlassCard from "./GlassCard";
import Pill from "./Pill";

// One project on the Projects page. Props: project (see data/projects.js)
export default function ProjectCard({ project }) {
  const { title, category, desc, tech, link, linkLabel } = project;

  return (
    <GlassCard as="article" hover className="flex flex-col p-6">
      <div>
        <Pill tone="leaf">{category}</Pill>
      </div>
      <h3 className="mt-3 text-2xl font-extrabold">{title}</h3>
      <p className="mt-2 text-ink/80">{desc}</p>

      <p className="mt-4 text-xs font-bold tracking-wide text-ink/60 uppercase">Tech stack</p>
      <ul className="mt-2 flex flex-wrap gap-2">
        {tech.map((item) => (
          <li key={item}>
            <Pill>{item}</Pill>
          </li>
        ))}
      </ul>

      <div className="mt-auto pt-5">
        <AeroButton href={link} variant="leaf" size="sm">
          {linkLabel}
        </AeroButton>
      </div>
    </GlassCard>
  );
}
