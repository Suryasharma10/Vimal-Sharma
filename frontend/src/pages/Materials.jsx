import { materialCategories } from "../data/materials";

export default function Materials() {
  return (
    <section className="mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <div className="max-w-3xl">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-amber-800 dark:text-amber-400">
          Materials and finishes
        </p>
        <h1 className="mt-3 text-3xl font-bold tracking-tight text-stone-950 dark:text-white sm:text-4xl lg:text-5xl">
          Choose a material
        </h1>
        <p className="mt-4 text-base leading-7 text-stone-600 dark:text-stone-300 sm:text-lg">
          Browse the materials and brands used in our construction work. Select a category to see the available items.
        </p>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {materialCategories.map((category) => (
          <a
            key={category.id}
            href={`/materials/${category.id}`}
            className="group overflow-hidden rounded-2xl border  bg-transparent shadow-sm transition hover:-translate-y-1 hover:border-amber-400 hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-700 border-white dark:bg-transparent"
          >
            <div className="aspect-[16/10] overflow-hidden bg-transparent dark:bg-transparent">
              <img
                src={category.image}
                alt={category.imageAlt}
                className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                loading="lazy"
              />
            </div>
            <div className="p-5 sm:p-6">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h2 className="text-xl font-semibold text-stone-950 dark:text-white">{category.name}</h2>
                  <p className="mt-1 text-sm text-stone-600 dark:text-stone-300">{category.subtitle}</p>
                </div>
                <span aria-hidden="true" className="text-xl text-amber-800 transition group-hover:translate-x-1 dark:text-amber-400">→</span>
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                {category.brands.map((brand) => (
                  <span key={brand} className="rounded-full bg-transparent px-3 py-1 text-xs font-medium text-stone-700 dark:bg-transparent dark:text-stone-200">
                    {brand}
                  </span>
                ))}
              </div>
              <p className="mt-5 text-sm font-semibold text-amber-800 dark:text-amber-400">
                View {category.items.length} {category.items.length === 1 ? "item" : "items"}
              </p>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}


