const services = [
  {
    title: "Homes and residences",
    detail: "Residential construction planned around each owner's needs, site, and scope.",
  },
  {
    title: "Apartments and buildings",
    detail: "Project coordination for apartment buildings and other building work.",
  },
  {
    title: "Civil engineering projects",
    detail: "Site-based civil works managed from preparation through execution.",
  },
  {
    title: "Painting and finishing",
    detail: "Painting projects and finishing work for new builds and renovation scopes.",
  },
];

const strengths = [
  "Project planning and site coordination",
  "Workforce and contractor coordination",
  "Material selection and specification follow-up",
  "Construction, renovation, and finishing oversight",
];

export default function Profile() {
  return (
    <div>
      <section className="relative isolate overflow-hidden text-stone-900 dark:text-stone-100">

        <div className="mx-auto grid w-full max-w-7xl items-center gap-10 px-4 py-14 sm:px-6 sm:py-20 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16 lg:px-8 lg:py-24">
          <div className="max-w-3xl">
            <div className="mb-8">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-cyan-800 dark:text-cyan-300">Project Manager</p>
              <p className="mt-2 text-xl font-semibold text-stone-700 dark:text-stone-200">Vimal Sharma</p>
            </div>

            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-cyan-800 dark:text-cyan-300">Company profile</p>
            <h1 className="mt-4 text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              Building with care, from plan to finish.
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-7 text-stone-600 dark:text-stone-300 sm:text-lg sm:leading-8">
              Vimal Sharma is a Project Manager with 13 years of experience in construction. He leads work across houses, apartments, residences, civil engineering projects, and painting assignments.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a href="/contact" className="inline-flex min-h-12 items-center justify-center rounded-lg bg-cyan-400 px-6 py-3 text-sm font-bold text-slate-950 transition hover:bg-cyan-300">
                Discuss a project
              </a>
              <a href="/projects" className="inline-flex min-h-12 items-center justify-center rounded-lg border border-stone-400 px-6 py-3 text-sm font-semibold text-stone-900 transition hover:border-cyan-700 hover:text-cyan-800 dark:border-white/25 dark:text-white dark:hover:border-cyan-300 dark:hover:text-cyan-200">
                Explore project work
              </a>
            </div>

            <div className="mt-10 flex flex-wrap gap-x-8 gap-y-4 border-t border-stone-300 dark:border-white/15 pt-6">
              <div>
                <p className="text-3xl font-bold text-cyan-800 dark:text-cyan-300">13</p>
                <p className="mt-1 text-sm text-stone-600 dark:text-stone-300">Years of experience</p>
              </div>
              <div className="min-w-40">
                <p className="text-lg font-semibold">Project Manager</p>
                <p className="mt-1 text-sm text-stone-600 dark:text-stone-300">Vimal Sharma</p>
              </div>
              <div className="min-w-40">
                <p className="text-lg font-semibold">Build to finish</p>
                <p className="mt-1 text-sm text-stone-600 dark:text-stone-300">Construction and painting</p>
              </div>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-md lg:ml-auto">
            <div aria-hidden="true" className="absolute -inset-4 rounded-[2rem] border border-cyan-300/20" />
            <div className="relative overflow-hidden rounded-[1.5rem] border border-stone-300 shadow-2xl dark:border-white/15 shadow-black/40">
              <img
                src="/images/profile/vimal-sharma.jpeg"
                alt="Vimal Sharma, Project Manager at A S Infra & Trading"
                className="aspect-[4/5] w-full object-cover object-top"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/95 via-slate-950/50 to-transparent px-6 pb-6 pt-20">
                <p className="text-2xl font-bold">Vimal Sharma</p>
                <p className="mt-1 text-sm font-medium text-cyan-200">Project Manager · A S INFRA &amp; TRADING</p>
              </div>
            </div>
            <div className="absolute -bottom-5 -left-3 rounded-xl border border-stone-300 bg-white/70 px-4 py-3 text-slate-950 shadow-xl backdrop-blur-sm dark:bg-slate-900/80 dark:text-white sm:-left-7 sm:px-5">
              <p className="text-2xl font-extrabold leading-none text-cyan-700">13 years</p>
              <p className="mt-1 text-xs font-semibold text-slate-600">of construction experience</p>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto grid w-full max-w-7xl gap-12 px-4 py-14 sm:px-6 sm:py-20 lg:grid-cols-[0.9fr_1.1fr] lg:px-8">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-cyan-800 dark:text-cyan-400">About the company</p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-stone-950 dark:text-white sm:text-4xl">
            A practical, hands-on approach to every project.
          </h2>
          <p className="mt-5 text-base leading-7 text-stone-600 dark:text-stone-300">
            At A S INFRA &amp; TRADING, Vimal Sharma manages construction and painting projects with a focus on clear planning, on-site coordination, suitable materials, and careful finishing. The work spans new residential builds, apartments, residences, civil works, and painting projects.
          </p>
        </div>

        <div className="rounded-2xl border border-stone-200 bg-transparent p-6 shadow-sm dark:border-stone-800 dark:bg-transparent sm:p-8">
          <h3 className="text-lg font-semibold text-stone-950 dark:text-white">Project management focus</h3>
          <ul className="mt-5 grid gap-3 sm:grid-cols-2">
            {strengths.map((strength) => (
              <li key={strength} className="flex gap-3 rounded-xl bg-transparent p-4 text-sm leading-6 text-stone-700 dark:bg-transparent dark:text-stone-200">
                <span aria-hidden="true" className="mt-0.5 text-cyan-700 dark:text-cyan-400">◆</span>
                <span>{strength}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-y border-stone-200 bg-transparent dark:border-stone-800 dark:bg-transparent">
        <div className="mx-auto w-full max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-cyan-800 dark:text-cyan-400">Areas of work</p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-stone-950 dark:text-white sm:text-4xl">Services shaped around the site and scope.</h2>
          </div>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((service) => (
              <article key={service.number} className="rounded-2xl border border-stone-200 bg-transparent p-5 dark:border-stone-800 dark:bg-transparent sm:p-6">
                <p className="text-sm font-bold tracking-wider text-cyan-800 dark:text-cyan-400">{service.number}</p>
                <h3 className="mt-4 text-lg font-semibold text-stone-950 dark:text-white">{service.title}</h3>
                <p className="mt-2 text-sm leading-6 text-stone-600 dark:text-stone-300">{service.detail}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto flex w-full max-w-7xl flex-col gap-5 px-4 py-12 sm:px-6 sm:py-16 lg:flex-row lg:items-center lg:justify-between lg:px-8">
        <div>
          <h2 className="text-2xl font-bold text-stone-950 dark:text-white sm:text-3xl">Planning a construction or painting project?</h2>
          <p className="mt-2 text-stone-600 dark:text-stone-300">Talk with A S INFRA &amp; TRADING about your site, scope, and next steps.</p>
        </div>
        <a href="/contact" className="inline-flex min-h-12 shrink-0 items-center justify-center rounded-lg bg-slate-950 px-6 py-3 text-sm font-semibold text-white transition hover:bg-cyan-800 dark:bg-cyan-400 dark:text-slate-950 dark:hover:bg-cyan-300">Contact the team</a>
      </section>
    </div>
  );
}




