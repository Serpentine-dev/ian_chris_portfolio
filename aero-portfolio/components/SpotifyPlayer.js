import GlassCard from "./GlassCard";

// Spotify playlist embed. Props: playlistId
export default function SpotifyPlayer({ playlistId }) {
  return (
    <GlassCard className="mt-5 p-3">
      <iframe
        title="My Spotify playlist"
        src={`https://open.spotify.com/embed/playlist/${playlistId}`}
        width="100%"
        height="352"
        loading="lazy"
        allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
        className="rounded-2xl border-0"
      />
    </GlassCard>
  );
}
