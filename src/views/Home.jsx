import {useEffect, useState} from 'react';
import {Link} from 'react-router';
import {useRestaurant} from '../contexts/restaurantContext';
import RestaurantInfoColumn from '../components/home/RestaurantInfoColumn';
import DiscountsColumn from '../components/home/DiscountsColumn';
import AnnouncementsColumn from '../components/home/AnnouncementsColumn';

const DEFAULT_RESTAURANT_API = 'http://127.0.0.1:3000/api/v1/restaurants';
const RESTAURANT_API_URL =
  import.meta.env.VITE_RESTAURANT_API || DEFAULT_RESTAURANT_API;

const FALLBACK_RESTAURANTS = [
  {
    restaurant_id: 1,
    name: 'Ravintola 1',
    address: 'Esimerkkikatu 1, 00100 Helsinki',
    phone_number: '+358 40 123 4567',
    email: 'ravintola1@example.fi',
    opening_hours: 'Ma–Pe 10:30–20:00, La 12:00–20:00',
  },
];

/**
 * Displays the restaurant home page, including details, discounts and
 * announcements for the selected restaurant.
 *
 * @component
 * @returns {JSX.Element} Home page.
 */
export default function Home() {
  const {selectedRestaurantId, setSelectedRestaurantId} = useRestaurant();
  const [restaurants, setRestaurants] = useState(FALLBACK_RESTAURANTS);
  const [loadingRestaurants, setLoadingRestaurants] = useState(true);
  const [restaurantError, setRestaurantError] = useState('');

  useEffect(() => {
    let ignore = false;

    async function loadRestaurants() {
      setLoadingRestaurants(true);
      setRestaurantError('');

      try {
        const res = await fetch(RESTAURANT_API_URL);
        const payload = await res.json();

        if (ignore) return;

        if (!res.ok) {
          setRestaurantError(
            payload.message || 'Ravintoloiden lataus epäonnistui.',
          );
          setLoadingRestaurants(false);
          return;
        }

        const list = Array.isArray(payload)
          ? payload
          : Array.isArray(payload.data)
            ? payload.data
            : [];

        if (list.length > 0) {
          setRestaurants(list);
          const hasSelected = list.some(
            (r) => Number(r.restaurant_id) === Number(selectedRestaurantId),
          );
          if (!hasSelected) {
            setSelectedRestaurantId(Number(list[0].restaurant_id));
          }
        }
      } catch (err) {
        if (!ignore) {
          console.error('Failed to fetch restaurants:', err);
          setRestaurantError('Yhteysvirhe ravintolapalvelimeen.');
        }
      } finally {
        if (!ignore) {
          setLoadingRestaurants(false);
        }
      }
    }

    loadRestaurants();
    return () => {
      ignore = true;
    };
  }, []);

  const activeRestaurant =
    restaurants.find(
      (r) => Number(r.restaurant_id) === Number(selectedRestaurantId),
    ) || restaurants[0];

  return (
    <section
      className="mx-auto my-6 w-[90%] rounded-2xl bg-[#dfdcd5] p-6"
      aria-label="Etusivu"
    >
      <h1 className="mb-5 text-center text-2xl font-bold text-[#222222]">
        Tervetuloa!
      </h1>

      <div className="grid grid-cols-1 items-start gap-5 lg:grid-cols-3">
        <RestaurantInfoColumn
          activeRestaurant={activeRestaurant}
          loading={loadingRestaurants}
          error={restaurantError}
        />
        <div className="flex flex-col gap-5">
          <DiscountsColumn
            restaurantId={selectedRestaurantId}
            restaurantName={activeRestaurant?.name}
          />
          <Link
            to="/menu"
            className="block w-full overflow-hidden rounded-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f4901a]"
          >
            <picture>
              <source media="(max-width: 600px)" srcSet="/tilaa-nyt-480.webp" />
              <img
                src="/tilaa-nyt.webp"
                alt="Tilaa nyt – siirry ruokalistaan"
                width="2576"
                height="1718"
                loading="eager"
                fetchPriority="high"
                decoding="async"
                className="block h-auto w-full object-contain"
              />
            </picture>
          </Link>
          <div className="w-full overflow-hidden rounded-xl">
            <picture>
              <source media="(max-width: 600px)" srcSet="/ravintola-480.webp" />
              <img
                src="/ravintola.webp"
                alt="Ruoka Ravintola Kevätkääryleessä"
                width="2576"
                height="1718"
                loading="lazy"
                decoding="async"
                className="block h-auto w-full object-contain"
              />
            </picture>
          </div>
        </div>
        <AnnouncementsColumn
          restaurantId={selectedRestaurantId}
          restaurantName={activeRestaurant?.name}
        />
      </div>
    </section>
  );
}
