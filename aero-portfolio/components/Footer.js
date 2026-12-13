import { site } from "@/data/site";

// Bottom text shown on every page
export default function Footer() {
  return (
    <footer className="mt-24 pb-8 text-center text-sm font-medium text-ink/75">
      © {new Date().getFullYear()} {site.fullName}. Built with Next.js and Tailwind CSS.
    </footer>
  );
}
