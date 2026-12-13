"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import GlassCard from "./GlassCard";
import NavLink from "./NavLink";
import ThemeToggle from "./ThemeToggle";
import { navLinks } from "@/data/navLinks";
import { site } from "@/data/site";

// Top bar shown on every page: logo, page links, theme toggle and a mobile menu button
export default function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-3 z-50 px-3">
      <GlassCard
        as="nav"
        radius="rounded-full"
        aria-label="Main"
        className="mx-auto flex max-w-5xl items-center justify-between gap-2 px-3 py-2 sm:px-5"
      >
        <Link
          href="/"
          className="bg-linear-to-b from-grad-a via-grad-b to-grad-c bg-clip-text pl-2 text-lg font-extrabold text-transparent"
        >
          {site.name}
        </Link>

        {/* Desktop links */}
        <ul className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) => (
            <li key={link.href}>
              <NavLink href={link.href} label={link.label} active={pathname === link.href} />
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          {/* Hamburger button (phones and tablets) */}
          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            className="grid size-9 cursor-pointer place-items-center rounded-full border border-white/80 bg-[linear-gradient(180deg,var(--color-glass-top),var(--color-glass-bottom))] text-ink shadow-[0_4px_10px_rgba(11,58,83,0.2),inset_0_1px_0_rgba(255,255,255,0.9)] md:hidden"
          >
            <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              {menuOpen ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </div>
      </GlassCard>

      {/* Mobile dropdown */}
      {menuOpen && (
        <GlassCard id="mobile-menu" className="mx-auto mt-2 max-w-5xl p-3 md:hidden">
          <ul className="grid gap-1">
            {navLinks.map((link) => (
              <li key={link.href}>
                <NavLink
                  href={link.href}
                  label={link.label}
                  active={pathname === link.href}
                  onClick={() => setMenuOpen(false)}
                />
              </li>
            ))}
          </ul>
        </GlassCard>
      )}
    </header>
  );
}
