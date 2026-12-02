import {useState} from 'react';
import {useRestaurant} from '../contexts/restaurantContext';
import RestaurantInfoColumn from '../components/home/RestaurantInfoColumn';
import DiscountsColumn from '../components/home/DiscountsColumn';
import AnnouncementsColumn from '../components/home/AnnouncementsColumn';

const PLACEHOLDER_RESTAURANTS = [
  {
    restaurant_id: 1,
    name: 'Ravintola 1',
    address: 'Esimerkkikatu 1, 00100 Helsinki',
    phone_number: '+358 40 123 4567',
    email: 'ravintola1@example.fi',
    opening_hours: 'Ma–Pe 10:30–20:00, La 12:00–20:00',
  },
  {
    restaurant_id: 2,
    name: 'Ravintola 2',
    address: 'Mallikatu 10, 01300 Vantaa',
    phone_number: '+358 40 765 4321',
    email: 'ravintola2@example.fi',
    opening_hours: 'Ma–Pe 11:00–21:00, La–Su 12:00–21:00',
  },
];

export default function Home() {
  const {selectedRestaurantId, setSelectedRestaurantId} = useRestaurant();
  const [restaurants] = useState(PLACEHOLDER_RESTAURANTS);

  const activeRestaurant =
    restaurants.find((r) => r.restaurant_id === selectedRestaurantId) ||
    restaurants[0];

  return (
    <section
      className="mx-auto my-6 max-w-6xl rounded-2xl bg-[#dfdcd5] p-6"
      aria-label="Etusivu"
    >
      <h1 className="mb-5 text-center text-2xl font-bold text-[#222222]">
        Tervetuloa!
      </h1>

      <div className="grid grid-cols-1 items-start gap-5 lg:grid-cols-3">
        <RestaurantInfoColumn
          restaurants={restaurants}
          selectedRestaurantId={selectedRestaurantId}
          activeRestaurant={activeRestaurant}
          onSelectRestaurant={setSelectedRestaurantId}
        />
        <DiscountsColumn restaurantId={selectedRestaurantId} />
        <AnnouncementsColumn restaurantId={selectedRestaurantId} />
      </div>
    </section>
  );
}
