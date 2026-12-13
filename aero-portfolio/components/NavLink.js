import Link from "next/link";

const activeStyle =
  "relative isolate overflow-hidden border border-white/75 text-white [text-shadow:0_1px_2px_rgba(0,60,90,0.45)] bg-[linear-gradient(180deg,#5fd4ff,#19b5e8_50%,#0e8fc4)] shadow-[0_4px_12px_rgba(14,143,196,0.45),inset_0_1px_0_rgba(255,255,255,0.8)] before:absolute before:inset-x-0 before:top-0 before:bottom-1/2 before:-z-10 before:bg-[linear-gradient(180deg,rgba(255,255,255,0.7),rgba(255,255,255,0.1))]";

const idleStyle = "border border-transparent hover:bg-white/40 dark:hover:bg-white/10";

// One navbar link; the current page is highlighted. Props: href, label, active, onClick
export default function NavLink({ href, label, active, onClick }) {
  return (
    <Link
      href={href}
      onClick={onClick}
      aria-current={active ? "page" : undefined}
      className={`block rounded-full px-4 py-1.5 text-sm font-semibold transition ${
        active ? activeStyle : idleStyle
      }`}
    >
      {label}
    </Link>
  );
}
