import { site } from "./site";

// Contact cards. A card with an empty href shows only the text (no button).
export const contactLinks = [
  {
    id: "email",
    title: "Email",
    value: site.email,
    href: `mailto:${site.email}`,
    cta: "Send an email",
    variant: "aqua",
  },
  {
    id: "github",
    title: "GitHub",
    value: site.github.replace("https://", ""),
    href: site.github,
    cta: "View my GitHub",
    variant: "leaf",
  },
  {
    id: "facebook",
    title: "Facebook",
    value: site.facebookName,
    href: site.facebook,
    cta: "Open Facebook",
    variant: "aqua",
  },
];
