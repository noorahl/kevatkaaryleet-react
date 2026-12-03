const PLACEHOLDER_DISCOUNTS = [
  {
    id: 1,
    title: 'Lounastarjous -15%',
    detail: 'Voimassa arkisin klo 11–14 valituista annoksista.',
  },
  {
    id: 2,
    title: 'Kevätkääryleet 2 yhden hinnalla',
    detail: 'Koskee kasvis- ja kanakevätkääryleitä.',
  },
];

export default function DiscountsColumn({restaurantName}) {
  return (
    <section
      className="rounded-2xl bg-[#9c8f82] p-4 text-white"
      aria-label="Tarjoukset"
    >
      <h2 className="mb-1 text-xl font-semibold">Tarjoukset</h2>
      <p className="mb-3 text-xs text-white/85">
        Voimassa vain ravintolassa {restaurantName || ''}
      </p>

      <div className="flex flex-col gap-3">
        {PLACEHOLDER_DISCOUNTS.map((item) => (
          <article
            key={item.id}
            className="rounded-xl bg-[#dedad3] p-3.5 text-[#222222]"
          >
            <h3 className="mb-1 text-base font-semibold">{item.title}</h3>
            <p className="text-sm leading-relaxed">{item.detail}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
