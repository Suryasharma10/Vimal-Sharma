const services = [
  {
    title: "Residential construction",
    description: "Homes, residences, and apartment construction.",
    href: "/profile",
    icon: "home",
  },
  {
    title: "Civil works",
    description: "Planning and coordination for civil engineering work.",
    href: "/profile",
    icon: "building",
  },
  {
    title: "Materials and finishes",
    description: "Explore construction materials and finish options.",
    href: "/materials",
    icon: "layers",
  },
  {
    title: "Painting",
    description: "Interior, exterior, and finishing paint options.",
    href: "/materials/paints",
    icon: "paint",
  },
];

const iconPaths = {
  home: <><path d="m3 10 9-7 9 7" /><path d="M5 9v12h14V9M9 21v-7h6v7" /></>,
  building: <><path d="M4 21V5l10-2v18M14 9h6v12M2 21h20" /><path d="M8 8h2m-2 4h2m-2 4h2m8-3h1m-1 4h1" /></>,
  layers: <><path d="m3 8 9-5 9 5-9 5-9-5Z" /><path d="m3 12 9 5 9-5M3 16l9 5 9-5" /></>,
  paint: <><rect x="3" y="3" width="14" height="7" rx="2" /><path d="M17 6h3v7h-8v3m-2 0h4v6h-4z" /></>,
};

function ServiceIcon({ name }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6" aria-hidden="true">
      {iconPaths[name]}
    </svg>
  );
}

function Arrow() {
  return <span aria-hidden="true" className="home-arrow">→</span>;
}

export default function Hero() {
  return (
    <div className="home-page">
      <section className="home-hero relative isolate overflow-hidden">
        <div aria-hidden="true" className="home-hero-pattern" />
        <div className="relative mx-auto grid w-full max-w-7xl items-center gap-10 px-4 py-14 sm:px-6 sm:py-20 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:px-8 lg:py-24">
          <div className="home-intro max-w-3xl">
            <p className="home-eyebrow inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-bold uppercase tracking-[0.18em]">
              <span aria-hidden="true" className="h-2 w-2 rounded-full bg-cyan-500" />
              A S INFRA &amp; TRADING
            </p>
            <h1 className="mt-6 text-4xl font-bold leading-[1.08] tracking-tight sm:text-6xl lg:text-7xl">
              Building spaces <span className="home-accent">with purpose.</span>
            </h1>
            <p className="mt-5 max-w-xl text-base leading-7 text-stone-700 dark:text-stone-300 sm:text-lg sm:leading-8">
              Explore residential construction, civil works, painting, and the materials that bring each project to life.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="/profile" className="home-primary inline-flex min-h-12 items-center justify-center gap-3 rounded-xl px-6 py-3 text-sm font-bold">
                Explore our profile <Arrow />
              </a>
              <a href="/contact" className="home-secondary inline-flex min-h-12 items-center justify-center gap-3 rounded-xl border px-6 py-3 text-sm font-semibold">
                Discuss a project <Arrow />
              </a>
            </div>
          </div>
          <div className="home-visual relative mx-auto w-full max-w-xl">
            <div className="home-photo-frame relative overflow-hidden rounded-[1.75rem] border border-white/25 shadow-2xl">
              <img src="/images/materials/paint-main.jpg" alt="Residential exterior with columns and a finished facade" className="home-photo aspect-[4/3] w-full object-cover lg:aspect-[5/5.3]" fetchPriority="high" />
              <div className="home-photo-caption absolute inset-x-0 bottom-0 px-5 pb-5 pt-16 text-white sm:px-7 sm:pb-7">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-cyan-200">Construction and finishing</p>
                <p className="mt-1 text-xl font-bold sm:text-2xl">Spaces built with care</p>
              </div>
            </div>
            <div aria-hidden="true" className="home-visual-line" />
          </div>
        </div>
      </section>
      <section className="mx-auto w-full max-w-7xl px-4 pb-16 pt-4 sm:px-6 sm:pb-20 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-cyan-800 dark:text-cyan-300">Our work</p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">Explore our services</h2>
          </div>
          <a href="/materials" className="home-text-link inline-flex items-center gap-2 text-sm font-semibold text-cyan-800 dark:text-cyan-300">Browse materials <Arrow /></a>
        </div>
        <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service, index) => (
            <a key={service.title} href={service.href} className="home-service group rounded-2xl border p-5 sm:p-6" style={{ "--card-index": index }}>
              <span className="home-service-icon inline-flex h-11 w-11 items-center justify-center rounded-xl"><ServiceIcon name={service.icon} /></span>
              <h3 className="mt-5 text-lg font-bold">{service.title}</h3>
              <p className="mt-2 text-sm leading-6 text-stone-700 dark:text-stone-300">{service.description}</p>
              <span className="mt-4 inline-flex text-cyan-800 dark:text-cyan-300"><Arrow /></span>
            </a>
          ))}
        </div>
      </section>
    </div>
  );
}