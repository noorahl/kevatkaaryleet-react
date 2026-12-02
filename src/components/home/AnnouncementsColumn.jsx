const PLACEHOLDER_ANNOUNCEMENTS = [
  {
    id: 1,
    date: '02.12.2026',
    text: 'Joulun poikkeukselliset aukioloajat! Olemme avoinna klo 12-16 23.12. ja kiinni 24.12.',
  },
  {
    id: 2,
    date: '18.11.2026',
    text: 'Verkkotilaus ja nouto toimivat nyt suoraan valitusta ravintolasta!',
  },
];

export default function AnnouncementsColumn({restaurantId}) {
  return (
    <section
      className="rounded-2xl bg-[#9c8f82] p-4 text-white"
      aria-label="Tiedotteet"
    >
      <h2 className="mb-1 text-xl font-semibold">Tiedotteet</h2>
      <p className="mb-3 text-xs text-white/85">Ravintola #{restaurantId}</p>

      <div className="max-h-96 overflow-y-auto pr-1">
        {PLACEHOLDER_ANNOUNCEMENTS.map((notice) => (
          <article
            key={notice.id}
            className="mb-3.5 border-b border-white/25 pb-3.5 last:mb-0 last:border-b-0 last:pb-0"
          >
            <div className="mb-1 text-sm font-bold">{notice.date}</div>
            <p className="text-sm leading-relaxed">{notice.text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
