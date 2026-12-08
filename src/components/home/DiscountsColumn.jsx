import {useEffect, useState} from 'react';

const DEFAULT_API_BASE = 'http://127.0.0.1:3000/api/v1';

/**
 * Builds the discount API URL for a restaurant.
 *
 * @param {number|string} restaurantId - Restaurant identifier.
 * @returns {string} Campaign endpoint URL.
 */
function getDiscountsUrl(restaurantId) {
  if (import.meta.env.VITE_DISCOUNTS_API) {
    const base = import.meta.env.VITE_DISCOUNTS_API.replace(/\/$/, '');
    return `${base}/${restaurantId}`;
  }

  const rawRestaurantApi =
    import.meta.env.VITE_RESTAURANT_API || `${DEFAULT_API_BASE}/restaurants`;
  const apiRoot = rawRestaurantApi.replace(/\/restaurants\/?$/, '');
  return `${apiRoot}/discounts/${restaurantId}`;
}

function parsePayload(rawText) {
  try {
    return rawText ? JSON.parse(rawText) : null;
  } catch {
    return null;
  }
}

function formatDate(dateString) {
  if (!dateString) return '';

  const date = new Date(dateString);

  if (Number.isNaN(date.getTime())) return dateString;

  return new Intl.DateTimeFormat('fi-FI', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(date);
}

/**
 * Displays active discounts across all restaurants.
 *
 * @component
 * @param {Object} props - Component props.
 * @param {Array<Object>} props.restaurants - Restaurants whose campaigns are shown.
 * @param {number} [props.limit=Infinity] - Maximum number of campaign discounts to show.
 * @returns {JSX.Element} Restaurant campaign column.
 */
export default function DiscountsColumn({
  restaurants,
  limit = Infinity,
}) {
  const [discounts, setDiscounts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let ignore = false;

    async function loadDiscounts() {
      setLoading(true);
      setError('');

      try {
        const lists = await Promise.all(
          restaurants.map(async (restaurant) => {
            const res = await fetch(
              getDiscountsUrl(restaurant.restaurant_id),
            );
            const rawText = await res.text();
            const payload = parsePayload(rawText);

            if (!res.ok) {
              throw new Error(
                payload?.message ||
                  `Kampanjoiden lataus epäonnistui (HTTP ${res.status}).`,
              );
            }

            const list = Array.isArray(payload)
              ? payload
              : Array.isArray(payload?.data)
                ? payload.data
                : [];

            return list;
          }),
        );

        if (ignore) return;
        const list = lists.flat();
        setDiscounts(list);
      } catch (err) {
        if (!ignore) {
          console.error('Failed to fetch campaigns:', err);
          setError(
            err instanceof TypeError
              ? 'Yhteysvirhe kampanjoiden palvelimeen.'
              : err.message || 'Kampanjoiden lataus epäonnistui.',
          );
          setDiscounts([]);
        }
      } finally {
        if (!ignore) {
          setLoading(false);
        }
      }
    }

    loadDiscounts();
    return () => {
      ignore = true;
    };
  }, [restaurants]);

  const activeDiscounts = discounts.filter(
    (discount) =>
      discount.is_active !== 0 && discount.is_active !== '0' && discount.is_active !== false,

  );
  return (
    <section
      className="rounded-2xl bg-[#9c8f82] p-4 text-white"
      aria-label="Tarjoukset"
    >
      <h2 className="mb-1 text-xl font-semibold">Tarjouskampanjat</h2>
      <p className="mb-3 text-xs text-white/85">
        Tarjoukset voimassa valituissa ravintoloissa.
      </p>

      {loading && (
        <p className="text-sm text-white/85">Ladataan tarjouksia...</p>
      )}

      {!loading && error && <p className="text-sm text-amber-200">{error}</p>}

      {!loading && !error && activeDiscounts.length === 0 && (
        <p className="text-sm text-white/85">
          Ei voimassa olevia tarjouksia tällä hetkellä.
        </p>
      )}

      {!loading && !error && activeDiscounts.length > 0 && (
        <div className="flex flex-col gap-3">
          {activeDiscounts.slice(0, limit).map((item, idx) => {
            const id = item.discount_id ?? item.id ?? idx;
            const title = item.title || item.title_fi || 'Tarjous';
            const detail =
              item.start_date && item.end_date
                ? `Voimassa ${formatDate(item.start_date)} – ${formatDate(item.end_date)}`
                : item.end_date
                  ? `Voimassa ${formatDate(item.end_date)} asti`
                  : item.description_fi || item.description || '';

            return (
              <article
                key={id}
                className="rounded-xl bg-[#dedad3] p-3.5 text-[#222222]"
              >
                <h3 className="mb-1 text-base font-semibold">{title}</h3>
                {detail && <p className="text-sm leading-relaxed">{detail}</p>}
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
