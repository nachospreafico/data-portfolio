import { experienceData } from "./experienceData";
import ExperienceCard from "./ExperienceCard";

const Experience = () => (
  <section
    id="experience"
    aria-labelledby="experience-title"
    className="scroll-mt-20 bg-white py-12 sm:py-16"
  >
    <div className="mx-auto max-w-6xl px-6">
      <h2
        id="experience-title"
        className="text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl"
      >
        Professional experience
      </h2>
      <div className="mt-6 divide-y divide-slate-200 border-t border-slate-200">
        {experienceData.map((job) => (
          <ExperienceCard key={job.company + job.from} {...job} />
        ))}
      </div>
    </div>
  </section>
);

export default Experience;
