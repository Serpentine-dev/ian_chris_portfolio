import ProjectFilter from "@/components/ProjectFilter";
import SectionTitle from "@/components/SectionTitle";
import { projects } from "@/data/projects";

export const metadata = {
  title: "Projects",
  description: "Projects I built in high school and while learning networking.",
};

// Projects page: filterable cards built from data/projects.js
export default function Projects() {
  return (
    <>
      <SectionTitle
        title="Projects"
        subtitle="Things I built in high school and while learning networking."
      />
      <ProjectFilter projects={projects} />
    </>
  );
}
