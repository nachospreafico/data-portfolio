const ExperienceCard = ({
  company,
  role,
  location,
  from,
  to,
  impact,
  summary,
  bullets,
  techStack,
}) => (
  <article className="grid gap-5 py-8 last:pb-0 lg:grid-cols-[1fr_2fr] lg:gap-12">
    <header>
      <h3 className="text-xl font-semibold tracking-tight text-slate-900">
        {company}
      </h3>
      <p className="mt-1 font-medium text-slate-700">{role}</p>
      <p className="mt-2 text-sm text-slate-600">
        {from} – {to} · {location}
      </p>
    </header>

    <div>
      <p className="text-lg font-semibold leading-snug text-blue-700">
        {impact}
      </p>
      <p className="mt-2 leading-relaxed text-slate-700">{summary}</p>
      <ul className="mt-4 list-disc space-y-2 pl-5 leading-relaxed text-slate-700 marker:text-blue-600">
        {bullets.map((bullet) => (
          <li key={bullet} className="pl-1">{bullet}</li>
        ))}
      </ul>
      <ul aria-label="Selected tools" className="mt-5 flex flex-wrap gap-2">
        {techStack.map((tool) => (
          <li key={tool} className="rounded-md bg-slate-100 px-3 py-1 text-sm font-medium text-slate-700">
            {tool}
          </li>
        ))}
      </ul>
    </div>
  </article>
);

export default ExperienceCard;
