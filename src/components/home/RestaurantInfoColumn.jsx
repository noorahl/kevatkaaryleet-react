export default function RestaurantInfoColumn({
  activeRestaurant,
  loading = false,
  error = '',
}) {
  const hours = activeRestaurant?.opening_hours || '';
  const infoText = activeRestaurant?.info_text_fi || '';
  const phone = activeRestaurant?.phone_number || activeRestaurant?.phone || '';
  const allWeekHours = hours.match(/^\s*ma\s*[-–]\s*su\b(.*)$/i);
  const parsedOpeningHourRows = hours.match(
    /(?:^|\s)(?:ma|ti|ke|to|pe|la|su)(?:\s*[-–]\s*(?:ma|ti|ke|to|pe|la|su))?\b[\s\S]*?(?=\s+(?:ma|ti|ke|to|pe|la|su)(?:\s*[-–]\s*(?:ma|ti|ke|to|pe|la|su))?\b|$)/gi,
  );
  const openingHourRows = allWeekHours
    ? [`ma-pe${allWeekHours[1]}`, `la-su${allWeekHours[1]}`]
    : (parsedOpeningHourRows?.map((row) => row.trim()) ??
      hours.split(/\s*[,;\n]\s*/).filter(Boolean));

  return (
    <aside className="flex flex-col gap-4">
      <div className="rounded-2xl bg-[#9c8f82] p-4 text-white">
        <h2 className="mb-3 text-xl font-semibold">Aukioloajat</h2>

        {loading && (
          <p className="mb-2 text-xs text-white/85">
            Päivitetään ravintolan tietoja...
          </p>
        )}
        {error && <p className="mb-2 text-xs text-amber-200">{error}</p>}

        <ul className="my-1 list-disc space-y-1 pl-5 text-sm leading-relaxed">
          {openingHourRows.map((row, index) => (
            <li key={`${row}-${index}`}>{row}</li>
          ))}
        </ul>
        <div className="my-1 space-y-1 text-sm leading-relaxed">
          {activeRestaurant?.address && <p>{activeRestaurant.address}</p>}
          {phone && <p>{phone}</p>}
          {activeRestaurant?.email && <p>{activeRestaurant.email}</p>}
        </div>

        {infoText && (
          <>
            <h3 className="mt-4 mb-2 text-lg font-semibold">
              Tietoa ravintolasta
            </h3>
            <p className="text-sm leading-relaxed">{infoText}</p>
          </>
        )}

        <h3 className="mt-4 mb-2 text-lg font-semibold">Reittiohjeet</h3>
        <div className="grid min-h-36 place-items-center rounded-xl bg-[#dedad3] p-3 text-center text-sm text-[#333333]">
          Kartta tulossa ({activeRestaurant?.address || 'Osoite'})
        </div>
      </div>
    </aside>
  );
}
