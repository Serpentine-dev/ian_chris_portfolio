// Project cards. "category" is used by the filter buttons on the Projects page.
// TODO: replace each link with the real GitHub repo or live link of the project.
export const projects = [
  {
    id: "cut-class-catcher",
    title: "Cut-Class Catcher",
    category: "Hardware",
    desc: "A CCTV-style alarm built with an ESP32-CAM. When a sensor is triggered, the camera takes a picture and sends it straight to Telegram. We made it to catch students who cut class.",
    tech: ["ESP32-CAM", "C++", "Telegram", "Sensor"],
    link: "https://github.com/Serpentine-dev",
    linkLabel: "View on GitHub",
  },
  {
    id: "js-essentials",
    title: "JavaScript Essentials 1",
    category: "Course",
    desc: "Completed the JavaScript Essentials 1 course from Cisco Networking Academy (20 May 2026), covering the core language: variables, functions, control flow and more.",
    tech: ["JavaScript", "Cisco Networking Academy"],
    link: "/cisco-certificate.pdf",
    linkLabel: "View certificate",
  },
  {
    id: "portfolio",
    title: "This Portfolio",
    category: "Web",
    desc: "My personal website with a Frutiger Aero look, a dark mode, a project filter and a validated contact form.",
    tech: ["Next.js", "React", "Tailwind CSS", "JavaScript"],
    link: "https://github.com/Serpentine-dev/portfolio",
    linkLabel: "View on GitHub",
  },
];
