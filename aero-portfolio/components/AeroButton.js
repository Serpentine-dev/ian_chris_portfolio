import Link from "next/link";

const base =
  "relative isolate inline-flex cursor-pointer items-center justify-center gap-2 overflow-hidden rounded-full border border-white/75 font-bold transition duration-200 hover:-translate-y-0.5 hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-aqua before:absolute before:inset-x-0 before:top-0 before:bottom-1/2 before:-z-10 before:rounded-t-full before:bg-[linear-gradient(180deg,rgba(255,255,255,0.7),rgba(255,255,255,0.1))]";

const variants = {
  aqua: "text-white [text-shadow:0_1px_2px_rgba(0,60,90,0.45)] bg-[linear-gradient(180deg,#5fd4ff_0%,#19b5e8_50%,#0e8fc4_100%)] shadow-[0_6px_16px_rgba(14,143,196,0.45),inset_0_1px_0_rgba(255,255,255,0.8)]",
  leaf: "text-white [text-shadow:0_1px_2px_rgba(20,80,10,0.45)] bg-[linear-gradient(180deg,#b6f58f_0%,#7ed957_50%,#4fb52f_100%)] shadow-[0_6px_16px_rgba(79,181,47,0.45),inset_0_1px_0_rgba(255,255,255,0.8)]",
  glass:
    "text-ink bg-[linear-gradient(180deg,var(--color-glass-top),var(--color-glass-bottom))] shadow-[0_6px_16px_rgba(11,58,83,0.15),inset_0_1px_0_rgba(255,255,255,0.9)]",
};

const sizes = {
  md: "px-6 py-3",
  sm: "px-4 py-1.5 text-sm",
};

// A glossy pill button. With an href it becomes a link, without one it is a <button>.
// Props: href, variant (aqua | leaf | glass), size (md | sm), className, children
export default function AeroButton({
  href,
  variant = "aqua",
  size = "md",
  className = "",
  children,
  ...rest
}) {
  const classes = `${base} ${variants[variant]} ${sizes[size]} ${className}`;

  if (!href) {
    return (
      <button className={classes} {...rest}>
        {children}
      </button>
    );
  }

  // A page inside this site (like /about) uses the Next.js Link; anything else is a normal link
  const isPage = href.startsWith("/") && !href.includes(".");
  if (isPage) {
    return (
      <Link href={href} className={classes} {...rest}>
        {children}
      </Link>
    );
  }

  // Websites and files (PDF) open in a new tab; mailto: links stay as they are
  const opensNewTab = href.startsWith("http") || (href.startsWith("/") && href.includes("."));
  return (
    <a
      href={href}
      className={classes}
      {...(opensNewTab ? { target: "_blank", rel: "noreferrer" } : {})}
      {...rest}
    >
      {children}
    </a>
  );
}
