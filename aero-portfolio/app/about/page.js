import GlassCard from "@/components/GlassCard";
import Orb from "@/components/Orb";
import SafeImage from "@/components/SafeImage";
import SectionTitle from "@/components/SectionTitle";
import SpotifyPlayer from "@/components/SpotifyPlayer";
import { bio, education, facts, goals } from "@/data/about";
import { site } from "@/data/site";

export const metadata = {
  title: "About",
  description: "Biography, education, and career goals.",
};

// About page: biography, education, career goals and my playlist
export default function About() {
  return (
    <>
      <SectionTitle title="About Me" />

      <div className="mt-8 grid items-start gap-6 md:grid-cols-3">
        <GlassCard className="p-3">
          <SafeImage
            src={site.photo}
            fallback="/profile-placeholder.svg"
            alt={`Photo of ${site.fullName}`}
            className="aspect-square w-full rounded-2xl object-cover"
          />
        </GlassCard>

        <GlassCard className="space-y-4 p-6 text-lg md:col-span-2">
          {bio.map((paragraph) => (
            <p key={paragraph} className="text-ink/85">
              {paragraph}
            </p>
          ))}
          <dl className="grid gap-3 pt-2 sm:grid-cols-3">
            {facts.map((fact) => (
              <div key={fact.label} className="rounded-xl bg-white/40 p-3 dark:bg-white/10">
                <dt className="text-xs font-bold tracking-wide text-ink/60 uppercase">{fact.label}</dt>
                <dd className="text-sm font-semibold">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </GlassCard>
      </div>

      <SectionTitle level="section" title="Education" orb="aqua" />
      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        {education.map((item) => (
          <GlassCard key={item.id} className="p-5">
            <h3 className="text-lg font-extrabold">{item.school}</h3>
            <p className="mt-1 font-medium text-ink/80">{item.program}</p>
            <p className="mt-1 text-sm font-semibold text-ink/60">{item.years}</p>
          </GlassCard>
        ))}
      </div>

      <SectionTitle level="section" title="Career Goals" orb="leaf" />
      <GlassCard className="mt-5 p-6">
        <ul className="space-y-3 text-lg">
          {goals.map((goal) => (
            <li key={goal} className="text-ink/85">
              <Orb tone="leaf" />
              {goal}
            </li>
          ))}
        </ul>
      </GlassCard>

      <SectionTitle
        level="section"
        title="My Playlist"
        subtitle="What I listen to while I code."
        orb="aqua"
      />
      <SpotifyPlayer playlistId={site.spotifyPlaylistId} />
    </>
  );
}
