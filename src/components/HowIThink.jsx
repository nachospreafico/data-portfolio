const HowIThink = () => (
  <section
    id="how-i-think"
    aria-labelledby="booking-title"
    className="bg-slate-50 py-12 sm:py-16"
  >
    <div className="mx-auto max-w-6xl px-6">
      <p className="text-xs font-semibold uppercase tracking-widest text-blue-700">
        Portfolio case study · Product analytics
      </p>
      <h2
        id="booking-title"
        className="mt-3 text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl"
      >
        Should the marketplace launch Instant Booking?
      </h2>

      <div className="mt-6 grid items-start gap-8 lg:grid-cols-[3fr_2fr] lg:gap-12">
        <div className="space-y-4 leading-relaxed text-slate-700">
          <p>
            I analyzed an A/B test to see whether letting customers book without
            messaging a provider first led to more bookings. I also checked
            whether cancellations rose or demand shifted toward the busiest
            providers.
          </p>
          <p>
            <strong className="font-semibold text-slate-900">
              I recommended launching Instant Booking.
            </strong>{" "}
            Conversion improved, and the top 10% of providers received a smaller
            share of bookings. Cancellations edged up from 0.65% to 0.71%, so
            I’d phase in access and monitor that rate.
          </p>
          <a
            href="https://github.com/nachospreafico/instant-booking-ab-test-marketplace"
            className="inline-flex min-h-11 items-center gap-2 rounded text-sm font-semibold text-blue-700 underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600"
          >
            Read the analysis on GitHub <span aria-hidden="true">↗</span>
          </a>
        </div>

        <figure className="rounded-2xl border border-slate-200 bg-white p-6">
          <figcaption className="text-sm font-medium text-slate-700">
            Search-to-booking conversion
          </figcaption>
          <p className="mt-2 text-3xl font-semibold tracking-tight text-blue-700">
            +1.07{" "}
            <span className="text-base font-medium">percentage points</span>
          </p>
          <p className="mt-1 text-sm text-slate-600">
            95% confidence interval of +0.47 to +1.67 percentage points
          </p>
          <dl className="mt-5 space-y-3 border-t border-slate-200 pt-4 text-sm">
            {[
              ["Control", "7.15%"],
              ["Instant Booking", "8.22%"],
            ].map(([group, rate]) => (
              <div
                key={group}
                className="flex items-baseline justify-between gap-3"
              >
                <dt className="text-slate-600">{group}</dt>
                <dd className="font-semibold tabular-nums text-slate-900">
                  {rate}
                </dd>
              </div>
            ))}
          </dl>
        </figure>
      </div>
    </div>
  </section>
);

export default HowIThink;
