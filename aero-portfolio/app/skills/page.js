import CertificateCard from "@/components/CertificateCard";
import ResumeCard from "@/components/ResumeCard";
import SectionTitle from "@/components/SectionTitle";
import SkillBadge from "@/components/SkillBadge";
import { certificate } from "@/data/certificate";
import { resume } from "@/data/resume";
import { languages, learning } from "@/data/skills";

export const metadata = {
  title: "Skills",
  description: "Programming languages, resume and Cisco certificate.",
};

// Skills page: skill cards (from arrays), resume and certificate
export default function Skills() {
  return (
    <>
      <SectionTitle title="Skills" />

      <SectionTitle level="section" title="Languages I know" />
      <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {languages.map((skill) => (
          <SkillBadge key={skill.name} name={skill.name} note={skill.note} />
        ))}
      </div>

      <SectionTitle level="section" title="Still learning" />
      <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {learning.map((skill) => (
          <SkillBadge key={skill.name} name={skill.name} note={skill.note} />
        ))}
      </div>

      <SectionTitle level="section" title="Resume" orb="aqua" />
      <ResumeCard resume={resume} />

      <SectionTitle level="section" title="Certificate" orb="leaf" />
      <CertificateCard certificate={certificate} />
    </>
  );
}
