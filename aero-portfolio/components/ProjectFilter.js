"use client";

import { useCallback, useMemo, useState } from "react";
import FilterBar from "./FilterBar";
import ProjectCard from "./ProjectCard";

// Filter buttons + the grid of project cards. Props: projects (array)
export default function ProjectFilter({ projects }) {
  const [activeCategory, setActiveCategory] = useState("All");

  // Build the button list from the projects themselves ("All" + each unique category)
  const categories = useMemo(
    () => ["All", ...new Set(projects.map((project) => project.category))],
    [projects]
  );

  // Only recalculate the visible projects when the list or the selected category changes
  const visibleProjects = useMemo(
    () =>
      activeCategory === "All"
        ? projects
        : projects.filter((project) => project.category === activeCategory),
    [projects, activeCategory]
  );

  const handleChange = useCallback((category) => setActiveCategory(category), []);

  return (
    <>
      <FilterBar categories={categories} active={activeCategory} onChange={handleChange} />

      <p className="sr-only" aria-live="polite">
        Showing {visibleProjects.length} project{visibleProjects.length === 1 ? "" : "s"}
      </p>

      <div className="mt-6 grid gap-6 sm:grid-cols-2">
        {visibleProjects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </>
  );
}
