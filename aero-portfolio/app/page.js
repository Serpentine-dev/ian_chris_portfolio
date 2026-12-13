import AeroButton from "@/components/AeroButton";
import Orb from "@/components/Orb";
import PhotoSphere from "@/components/PhotoSphere";
import Pill from "@/components/Pill";
import StatCard from "@/components/StatCard";
import { highlights } from "@/data/highlights";
import { site } from "@/data/site";

// Home page: hero section (name, role, tagline, photo, buttons) + highlight cards
export default function Home() {
  return (
    <section className="grid items-center gap-10 pt-14 md:grid-cols-5 md:pt-20">
      <div className="md:col-span-3">
        <Pill tone="leaf">
          <Orb tone="leaf" />
          Welcome to my portfolio
        </Pill>

        <h1 className="mt-5 text-5xl leading-tight font-extrabold text-ink [text-shadow:0_2px_0_rgba(255,255,255,0.8),0_6px_18px_rgba(25,181,232,0.35)] sm:text-7xl dark:[text-shadow:0_2px_14px_rgba(25,181,232,0.6)]">
          Hi, I&apos;m{" "}
          <span className="bg-linear-to-b from-grad-a via-grad-b to-grad-c bg-clip-text text-transparent [text-shadow:none]">
            {site.name}
          </span>
        </h1>
        <p className="mt-3 text-xl font-semibold text-ink/85">{site.role}</p>
        <p className="mt-4 max-w-xl text-lg text-ink/80">{site.tagline}</p>

        <div className="mt-8 flex flex-wrap gap-3">
          <AeroButton href="/projects">View Projects</AeroButton>
          <AeroButton href="/contact" variant="leaf">
            Contact Me
          </AeroButton>
        </div>
      </div>

      <div className="md:col-span-2">
        <div className="mx-auto w-56 animate-[bob_5s_ease-in-out_infinite] motion-reduce:animate-none sm:w-64">
          <PhotoSphere
            src={site.photo}
            fallback="/profile-placeholder.svg"
            alt={`Photo of ${site.fullName}`}
          />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-3 md:col-span-5">
        {highlights.map((item) => (
          <StatCard key={item.label} label={item.label} sub={item.sub} />
        ))}
      </div>
    </section>
  );
}
