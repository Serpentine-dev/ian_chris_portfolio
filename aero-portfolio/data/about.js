import { site } from "./site";

// Biography paragraphs.
export const bio = [
  "Hi! I'm Ian Chris, a student from Bunawan, Davao City who loves building things with code and electronics. In high school my classmates and I built an ESP32-CAM security camera, and that's when I got hooked.",
  "Right now I'm improving my programming and learning networking through Cisco Networking Academy. I want to keep building real projects and grow my skills every year.",
];

// TODO: replace these placeholders with your real school info.
export const education = [
  {
    id: "current",
    school: "Holy Cross of Davao College",
    program: "Bachelor of Science in Information Technology (BSIT)",
    years: "2026 – Present",
  },
  {
    id: "high-school",
    school: "Al Navarro National High School",
    program: "Senior High School",
    years: "2023 – 2025",
  },
];

// TODO: edit these so they sound like you.
export const goals = [
  "Keep building real projects with ESP32, C++ and JavaScript.",
  "Learn networking through Cisco Networking Academy and earn more certifications.",
  "Grow into a network engineer and build secure, reliable systems.",
];

export const facts = [
  { label: "Location", value: site.location },
  { label: "Focus", value: "Coding, ESP32 & Networking" },
  { label: "Status", value: "Student" },
];
