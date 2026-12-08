import {useEffect, useState} from 'react';
import {useUserContext} from '../../hooks/contextHooks';

const DEFAULT_MENU_API_URL = 'http://127.0.0.1:3000/api/v1/menu/1';
const MENU_BASE_URL = (
  import.meta.env.VITE_MENU_API || DEFAULT_MENU_API_URL
).replace(/\/\d+\/?$/, '');

/**
 * Displays the dishes that the signed-in user has added to favorites.
 *
 * @component
 * @returns {JSX.Element} Favorite dishes list.
 */
const ShowLiked = () => {
  const {user} = useUserContext();
  const [foods, setFoods] = useState([]);
  const [status, setStatus] = useState('Ladataan suosikkeja...');

  useEffect(() => {
    let ignore = false;

    async function loadFavorites() {
      const token = localStorage.getItem('token');
      if (!user || !token) {
        setFoods([]);
        setStatus('Kirjaudu sisään nähdäksesi suosikkisi.');
        return;
      }

      try {
        const res = await fetch(`${MENU_BASE_URL}/favorites`, {
          headers: {Authorization: `Bearer ${token}`},
        });
        const payload = await res.json();

        if (!res.ok) {
          throw new Error(payload.message || 'Suosikkeja ei voitu ladata.');
        }
        if (!Array.isArray(payload.data)) {
          throw new Error('Palvelin palautti virheelliset suosikkitiedot.');
        }
        if (ignore) return;

        setFoods(payload.data);
        setStatus(
          payload.data.length > 0 ? '' : 'Et ole vielä lisännyt suosikkeja.',
        );
      } catch (error) {
        if (!ignore) {
          setStatus(error.message || 'Suosikkeja ei voitu ladata.');
        }
      }
    }

    loadFavorites();
    return () => {
      ignore = true;
    };
  }, [user]);

  return (
    <section>
      <h1 className="mb-5 text-center text-2xl font-bold">Tykätyt ruuat</h1>
      {status && <p role="status">{status}</p>}
      <ul className="grid gap-3">
        {foods.map((food) => (
          <li
            key={food.food_id}
            className="flex items-center justify-between rounded-xl bg-[#dedad3] p-3 text-[#222222]"
          >
            <div className="flex items-center gap-2">
              <span className="font-semibold">
                {food.name_fi || food.name_eng || `Ruoka #${food.food_id}`}
              </span>
              {food.is_discounted && (
                <span className="rounded-full bg-[#b71c1c] px-2 py-1 text-xs font-bold text-white">
                  {food.discount_badge ||
                    food.discount_title ||
                    'Alennus'}
                </span>
              )}
            </div>
            <div className="flex items-baseline gap-2">
              {food.is_discounted && food.original_price != null && (
                <span className="text-xs text-[#777068] line-through">
                  {Number(food.original_price).toFixed(2)} €
                </span>
              )}
              {(food.effective_price ?? food.price) != null && (
                <span
                  className={`font-semibold ${
                    food.is_discounted ? 'text-[#b71c1c]' : ''
                  }`}
                >
                  {Number(
                    food.effective_price ?? food.price,
                  ).toFixed(2)} €
                </span>
              )}
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
};

export default ShowLiked;
