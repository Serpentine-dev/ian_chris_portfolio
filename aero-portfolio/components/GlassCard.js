// The glossy "glass" panel used all over the site.
// Props: as (HTML tag), radius (Tailwind rounded class), hover (lift on hover), className, children
export default function GlassCard({
  as: Tag = "div",
  radius = "rounded-3xl",
  hover = false,
  className = "",
  children,
  ...rest
}) {
  const hoverStyle = hover
    ? "transition duration-300 hover:-translate-y-1 hover:shadow-[0_20px_44px_rgba(11,58,83,0.3),inset_0_2px_0_rgba(255,255,255,1),inset_0_-14px_28px_rgba(25,181,232,0.2)]"
    : "";

  return (
    <Tag
      className={`relative isolate overflow-hidden border border-glass-edge bg-[linear-gradient(180deg,var(--color-glass-top),var(--color-glass-bottom))] shadow-[0_14px_36px_rgba(11,58,83,0.22),inset_0_2px_0_rgba(255,255,255,0.95),inset_0_-14px_28px_rgba(25,181,232,0.14)] backdrop-blur-xl backdrop-saturate-150 before:pointer-events-none before:absolute before:inset-x-0 before:top-0 before:bottom-1/2 before:-z-10 before:rounded-[inherit] before:bg-[linear-gradient(180deg,var(--color-gloss),transparent)] after:pointer-events-none after:absolute after:-top-[40%] after:-left-[20%] after:-z-10 after:h-[180%] after:w-[40%] after:rotate-[18deg] after:bg-[linear-gradient(90deg,transparent,rgba(255,255,255,0.22),transparent)] ${radius} ${hoverStyle} ${className}`}
      {...rest}
    >
      {children}
    </Tag>
  );
}
