import { useState } from "react";
import ProjectCard from "./ProjectCard";
import { projectsData } from "./projectsData";

const filters = [
  "Featured",
  "All",
  ...new Set(projectsData.map(({ group }) => group)),
];

const Projects = () => {
  const [active, setActive] = useState("Featured");
  const visible = projectsData.filter(({ featured, group }) =>
    active === "Featured" ? featured : active === "All" || active === group,
  );

  return (
    <section
      id="projects"
      aria-labelledby="projects-title"
      className="scroll-mt-20 bg-white py-12 sm:py-16"
    >
      <div className="mx-auto max-w-6xl px-6">
        <h2
          id="projects-title"
          className="text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl"
        >
          Selected projects
        </h2>
        <div
          role="group"
          aria-label="Filter projects"
          className="mt-6 flex flex-wrap gap-2"
        >
          {filters.map((filter) => (
            <button
              key={filter}
              type="button"
              aria-pressed={active === filter}
              aria-controls="project-results"
              onClick={() => setActive(filter)}
              className={`min-h-11 rounded-lg px-3 py-2 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600 ${
                active === filter
                  ? "bg-blue-600 text-white"
                  : "bg-slate-100 text-slate-700 hover:bg-slate-200"
              }`}
            >
              {filter}
            </button>
          ))}
        </div>
        <p role="status" className="my-5 text-sm text-slate-600">
          Showing {visible.length} of {projectsData.length} projects
        </p>
        <div id="project-results" className="grid gap-5 md:grid-cols-2">
          {visible.map((project) => (
            <ProjectCard key={project.links.github} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
