import {createContext, useContext, useEffect, useState} from 'react';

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
    info_text_fi: 'Ma–Pe 10:30–20:00, La 12:00–20:00',
  },
];

const RestaurantContext = createContext(null);

/**
 * Loads restaurants and provides the selected restaurant to descendants.
 *
 * @component
 * @param {Object} props - Component props.
 * @param {React.ReactNode} props.children - Descendant components.
 * @returns {JSX.Element} Restaurant context provider.
 */
export const RestaurantProvider = ({children}) => {
  const [restaurants, setRestaurants] = useState(FALLBACK_RESTAURANTS);
  const [selectedRestaurantId, setSelectedRestaurantId] = useState(1);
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
          setSelectedRestaurantId((prevId) => {
            const exists = list.some(
              (r) => Number(r.restaurant_id) === Number(prevId),
            );
            return exists ? prevId : Number(list[0].restaurant_id);
          });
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

  return (
    <RestaurantContext.Provider
      value={{
        restaurants,
        selectedRestaurantId,
        setSelectedRestaurantId,
        loadingRestaurants,
        restaurantError,
      }}
    >
      {children}
    </RestaurantContext.Provider>
  );
};

/**
 * Reads the restaurant context.
 *
 * @returns {Object} Restaurant data, selection state and loading status.
 * @throws {Error} When used outside RestaurantProvider.
 */
export const useRestaurant = () => {
  const ctx = useContext(RestaurantContext);
  if (!ctx) {
    throw new Error('useRestaurant must be used inside a RestaurantProvider');
  }
  return ctx;
};
