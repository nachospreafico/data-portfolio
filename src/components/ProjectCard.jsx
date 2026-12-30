const ProjectCard = ({ project }) => {
  const {
    group,
    title,
    description,
    tech,
    question,
    analysis,
    links,
    underConstruction,
  } = project;

  return (
    <article className="flex flex-col rounded-2xl border border-slate-200 bg-white p-5 sm:p-7">
      <p className="text-xs font-semibold uppercase tracking-wider text-blue-700">
        {group}
        {underConstruction && (
          <span className="text-amber-800"> · In progress</span>
        )}
      </p>
      <h3 className="mt-3 text-xl font-semibold tracking-tight text-slate-900">
        {title}
      </h3>
      <p className="mt-3 leading-relaxed text-slate-700">{description}</p>
      <ul aria-label="Tools" className="mb-5 mt-4 flex flex-wrap gap-2">
        {tech.map((tool) => (
          <li
            key={tool}
            className="rounded-md bg-slate-100 px-3 py-1 text-sm font-medium text-slate-700"
          >
            {tool}
          </li>
        ))}
      </ul>
      <div className="mt-auto border-t border-slate-200 pt-2 text-sm">
        {question && analysis && (
          <details>
            <summary className="cursor-pointer rounded py-3 font-semibold text-slate-900 hover:text-blue-700 focus-visible:outline-2 focus-visible:outline-blue-600">
              Case study<span className="sr-only"> for {title}</span>
            </summary>
            <p className="font-medium leading-relaxed text-slate-900">
              {question}
            </p>
            <p className="mb-2 mt-2 leading-relaxed text-slate-700">
              {analysis}
            </p>
          </details>
        )}
        {links.github && (
          <a
            href={links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center gap-2 rounded font-semibold text-blue-700 underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-blue-600"
          >
            View on GitHub
            <span className="sr-only"> for {title} (opens in a new tab)</span>
            <span aria-hidden="true">↗</span>
          </a>
        )}
      </div>
    </article>
  );
};

export default ProjectCard;
