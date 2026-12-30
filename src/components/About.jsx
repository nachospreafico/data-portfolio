const About = () => (
  <section
    id="about"
    aria-labelledby="about-title"
    className="scroll-mt-20 bg-slate-50 py-12 sm:py-16"
  >
    <div className="mx-auto grid max-w-6xl gap-8 px-6 lg:grid-cols-[3fr_2fr] lg:items-center lg:gap-12">
      <div>
        <p className="text-xs font-semibold uppercase tracking-widest text-blue-700">
          About me
        </p>
        <h2
          id="about-title"
          className="mt-3 text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl"
        >
          From medicine to analytics
        </h2>
        <div className="mt-5 space-y-4 leading-relaxed text-slate-700">
          <p>
            I’m Ignacio, though most people call me Nacho. I trained as a
            physician, and one question from medicine still shapes how I work as
            an analyst.
          </p>
          <p className="border-l-2 border-blue-600 pl-4 text-lg font-medium text-slate-900">
            What evidence would change my mind?
          </p>
          <p>
            At Coty, that question comes up when a market forecasts a big jump
            in demand. I compare the forecast with similar campaigns, then ask
            what’s different this time. A new launch or a shift in timing can
            make last year’s sales a poor benchmark.
          </p>
        </div>
      </div>

      <aside
        aria-labelledby="clinical-project-title"
        className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8"
      >
        <p className="text-sm font-medium text-blue-700">Independent project</p>
        <h3
          id="clinical-project-title"
          className="mt-2 text-xl font-semibold tracking-tight text-slate-900"
        >
          Clinical Trial Data Quality Monitor
        </h3>
        <p className="mt-3 leading-relaxed text-slate-700">
          A missing date can be perfectly reasonable for a study still in
          progress. I built a Python and SQL pipeline that checks public
          ClinicalTrials.gov records, explains each flag and prioritizes records
          for review.
        </p>
        <a
          href="https://github.com/nachospreafico/clinical-trial-data-quality"
          className="mt-3 inline-flex min-h-11 items-center gap-2 rounded text-sm font-semibold text-blue-700 underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600"
        >
          Explore the project on GitHub <span aria-hidden="true">↗</span>
        </a>
      </aside>
    </div>
  </section>
);

export default About;
