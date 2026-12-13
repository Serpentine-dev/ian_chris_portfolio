import SafeImage from "./SafeImage";

// Round photo in a glossy glass-sphere frame. Props: src, fallback, alt
export default function PhotoSphere({ src, fallback, alt }) {
  return (
    <div className="relative rounded-full border-2 border-white/95 bg-[linear-gradient(180deg,rgba(255,255,255,0.95),rgba(150,225,255,0.55))] p-[0.55rem] shadow-[0_18px_46px_rgba(11,58,83,0.35),0_0_0_8px_rgba(255,255,255,0.25),0_0_40px_rgba(25,181,232,0.55),inset_0_-10px_24px_rgba(25,181,232,0.35)] after:pointer-events-none after:absolute after:inset-[3%_22%_70%_22%] after:rounded-full after:bg-[linear-gradient(180deg,rgba(255,255,255,0.4),transparent)]">
      <SafeImage
        src={src}
        fallback={fallback}
        alt={alt}
        className="aspect-square w-full rounded-full object-cover"
      />
    </div>
  );
}
