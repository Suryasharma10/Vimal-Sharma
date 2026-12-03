import { materialCategories } from "../data/materials";

export default function Components({ categoryId }) {
  const category = materialCategories.find((item) => item.id === categoryId);

  if (!category) {
    return (
      <section className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold text-stone-950 dark:text-white">Material category not found</h1>
        <a href="/materials" className="mt-5 inline-flex text-sm font-semibold text-amber-800 hover:underline dark:text-amber-400">← Back to materials</a>
      </section>
    );
  }

  return (
    <section className="mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <a href="/materials" className="inline-flex min-h-11 items-center text-sm font-semibold text-amber-800 hover:underline dark:text-amber-400">
        ← All materials
      </a>
      <div className="mt-5 max-w-3xl">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-amber-800 dark:text-amber-400">Material options</p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-stone-950 dark:text-white sm:text-4xl">{category.name}</h1>
        <p className="mt-3 text-base leading-7 text-stone-600 dark:text-stone-300">{category.subtitle}. Brand and product selections are confirmed for each project.</p>
      </div>

      <p className="mt-6 rounded-lg bg-transparent px-4 py-3 text-sm leading-6 text-stone-600 dark:bg-transparent dark:text-stone-300">
        Photos are material references. Exact product packaging or brand-specific photos may vary by selection.
      </p>

      <div className="mt-9 overflow-hidden rounded-2xl border border-stone-200 bg-transparent dark:border-stone-800 dark:bg-transparent">
        <div className="hidden grid-cols-[minmax(8rem,12rem)_1fr_1fr] gap-6 border-b border-stone-200 bg-transparent px-6 py-3 text-xs font-semibold uppercase tracking-wide text-stone-500 dark:border-stone-800 dark:bg-transparent dark:text-stone-400 sm:grid">
          <span>Material image</span><span>Material</span><span>Company / brand</span>
        </div>
        <ul className="divide-y divide-stone-200 dark:divide-stone-800">
          {category.items.map((item, index) => (
            <li key={`${item.name}-${item.company}-${index}`} className="grid grid-cols-1 gap-4 p-4 sm:grid-cols-[minmax(8rem,12rem)_1fr_1fr] sm:items-center sm:gap-6 sm:px-6 sm:py-5">
              <img src={item.image} alt={item.name} className="aspect-[16/10] w-full rounded-lg bg-transparent object-cover dark:bg-transparent sm:aspect-[4/3]" loading="lazy" />
              <div>
                <p className="text-xs font-medium uppercase tracking-wide text-stone-500 dark:text-stone-400 sm:hidden">Material</p>
                <h2 className="mt-1 text-base font-semibold text-stone-950 dark:text-white sm:mt-0">{item.name}</h2>
              </div>
              <div>
                <p className="text-xs font-medium uppercase tracking-wide text-stone-500 dark:text-stone-400 sm:hidden">Company / brand</p>
                <p className="mt-1 text-sm text-stone-700 dark:text-stone-200 sm:mt-0">{item.company}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}



