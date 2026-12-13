import "./globals.css";
import { ThemeProvider } from "@/context/ThemeContext";
import Scenery from "@/components/Scenery";
import Bubbles from "@/components/Bubbles";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { site } from "@/data/site";

// Page titles become "About | Ian Chris Portfolio", etc. (good for SEO)
export const metadata = {
  title: {
    default: `${site.name} Portfolio`,
    template: `%s | ${site.name} Portfolio`,
  },
  description: `Portfolio of ${site.fullName}: projects, skills, certificates and contact.`,
};

// Shared layout: the navbar and footer appear on every page
export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="min-h-screen bg-[linear-gradient(180deg,var(--color-bg-1)_0%,var(--color-bg-2)_28%,var(--color-bg-3)_55%,var(--color-bg-4)_80%,var(--color-bg-5)_100%)] bg-fixed font-aero text-ink">
        <ThemeProvider>
          <Scenery />
          <Bubbles />
          <div className="relative z-10">
            <Navbar />
            <main className="mx-auto max-w-5xl animate-[fadeUp_0.6s_ease-out_both] px-4 sm:px-6">
              {children}
            </main>
            <Footer />
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
