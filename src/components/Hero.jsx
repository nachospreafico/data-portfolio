import profilePicture from "../assets/profile_picture.png";

const highlights = [
  { value: "5+ years", label: "In analytics at Coty and Panasonic" },
  { value: "≈40%", label: "Less manual reporting work at Panasonic" },
  {
    value: "Double-digit reduction",
    label: "In Value at Risk at Coty, supported by my forecast analysis",
  },
];

const button =
  "inline-flex min-h-11 items-center justify-center rounded-lg px-5 py-3 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600";

const Hero = () => (
  <section aria-labelledby="hero-title" className="bg-white text-slate-900">
    <div className="mx-auto max-w-6xl px-6 py-12 sm:py-16 lg:py-20">
      <div className="grid grid-cols-[1fr_auto] items-center gap-x-4 gap-y-6 lg:grid-cols-[1fr_16rem] lg:gap-x-12">
        <div>
          <p className="text-lg font-semibold tracking-tight">
            Ignacio Spreafico
          </p>
          <p className="mt-1 text-sm text-slate-600">
            Barcelona, Spain · EU citizen
          </p>
        </div>

        <img
          src={profilePicture}
          alt=""
          width={256}
          height={256}
          className="size-16 rounded-full object-cover ring-4 ring-slate-100 sm:size-24 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:size-64"
        />

        <div className="col-span-2 lg:col-span-1">
          <h1
            id="hero-title"
            className="text-4xl font-semibold leading-tight tracking-tight sm:text-5xl xl:text-6xl"
          >
            Senior Data Analyst
          </h1>
          <p className="mt-2 text-xl font-medium tracking-tight text-blue-700 sm:text-2xl">
            Business Intelligence &amp; Analytics Engineering
          </p>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
            At Coty, I build data models and dashboards that help global teams
            spot gaps between demand forecasts and quotas, assess inventory risk
            and decide where to allocate stock.
          </p>

          <ul aria-label="Core tools" className="mt-5 flex flex-wrap gap-2">
            {["SQL", "Python", "Power BI", "dbt", "Git"].map((tool) => (
              <li
                key={tool}
                className="rounded-md bg-slate-100 px-3 py-1 text-sm font-medium text-slate-700"
              >
                {tool}
              </li>
            ))}
          </ul>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <a
              href="#projects"
              className={`${button} bg-blue-600 text-white hover:bg-blue-700`}
            >
              View selected work
            </a>
            <a
              href="/Ignacio_Spreafico.pdf"
              download
              className={`${button} border border-slate-300 hover:bg-slate-50`}
            >
              Download CV
            </a>
            <a
              href="#contact"
              className={`${button} text-blue-700 hover:bg-blue-50`}
            >
              Contact me
            </a>
          </div>
        </div>
      </div>

      <dl className="mt-10 grid gap-6 border-t border-slate-200 pt-7 sm:grid-cols-3 lg:mt-14">
        {highlights.map(({ value, label }) => (
          <div key={value} className="flex flex-col gap-1">
            <dt className="max-w-xs text-sm leading-relaxed text-slate-600">
              {label}
            </dt>
            <dd className="order-first text-2xl font-semibold tracking-tight sm:text-3xl">
              {value}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  </section>
);

export default Hero;
