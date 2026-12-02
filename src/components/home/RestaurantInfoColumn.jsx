export default function RestaurantInfoColumn({
  restaurants,
  selectedRestaurantId,
  activeRestaurant,
  onSelectRestaurant,
}) {
  return (
    <aside className="flex flex-col gap-4">
      <select
        className="w-full rounded-xl bg-[#9c8f82] px-4 py-3 text-base font-semibold text-white outline-none"
        aria-label="Valitse ravintola"
        value={selectedRestaurantId}
        onChange={(e) => onSelectRestaurant(Number(e.target.value))}
      >
        {restaurants.map((restaurant) => (
          <option
            key={restaurant.restaurant_id}
            value={restaurant.restaurant_id}
          >
            {restaurant.name}
          </option>
        ))}
      </select>

      <div className="rounded-2xl bg-[#9c8f82] p-4 text-white">
        <h2 className="mb-3 text-xl font-semibold">Aukioloajat</h2>
        <p className="my-1 text-sm leading-relaxed">
          {activeRestaurant.opening_hours}
        </p>
        <p className="my-1 text-sm leading-relaxed">
          {activeRestaurant.address}
        </p>
        <p className="my-1 text-sm leading-relaxed">
          {activeRestaurant.phone_number}
        </p>
        <p className="my-1 text-sm leading-relaxed">{activeRestaurant.email}</p>

        <h3 className="mt-4 mb-2 text-lg font-semibold">Reittiohjeet</h3>
        <div className="grid min-h-36 place-items-center rounded-xl bg-[#dedad3] p-3 text-center text-sm text-[#333333]">
          Kartta tulossa ({activeRestaurant.address})
        </div>
      </div>
    </aside>
  );
}
