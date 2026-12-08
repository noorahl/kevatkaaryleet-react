import {useEffect, useState} from 'react';

const DEFAULT_API_BASE = 'http://127.0.0.1:3000/api/v1';

/**
 * Builds the discount API URL for the selected restaurant.
 *
 * @param {number|string} restaurantId - Selected restaurant identifier.
 * @returns {string} Discount endpoint URL.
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
 * Displays available discounts for a selected restaurant.
 *
 * @component
 * @param {Object} props - Component props.
 * @param {number|string} props.restaurantId - Selected restaurant identifier.
 * @param {string} [props.restaurantName] - Name shown with the discount list.
 * @param {number} [props.limit=Infinity] - Maximum number of discounts to show.
 * @returns {JSX.Element} Restaurant discount column.
 */
export default function DiscountsColumn({
  restaurantId,
  restaurantName,
  limit = Infinity,
}) {
  const [discounts, setDiscounts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!restaurantId) return;

    let ignore = false;

    async function loadDiscounts() {
      setLoading(true);
      setError('');

      try {
        const res = await fetch(getDiscountsUrl(restaurantId));
        const rawText = await res.text();
        let payload = null;
        try {
          payload = rawText ? JSON.parse(rawText) : null;
        } catch {
          payload = null;
        }

        if (ignore) return;

        if (!res.ok) {
          setError(
            payload?.message ||
              `Tarjousten lataus epäonnistui (HTTP ${res.status}).`,
          );
          setDiscounts([]);
          return;
        }

        const list = Array.isArray(payload)
          ? payload
          : Array.isArray(payload?.data)
            ? payload.data
            : [];

        setDiscounts(list);
      } catch (err) {
        if (!ignore) {
          console.error('Failed to fetch discounts:', err);
          setError('Yhteysvirhe tarjousten palvelimeen.');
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
  }, [restaurantId]);

  const activeDiscounts = discounts.filter(
    (discount) =>
      discount.is_active !== 0 && discount.is_active !== '0' && discount.is_active !== false,

  );
  return (
    <section
      className="rounded-2xl bg-[#9c8f82] p-4 text-white"
      aria-label="Tarjoukset"
    >
      <h2 className="mb-1 text-xl font-semibold">Tarjoukset</h2>
      <p className="mb-3 text-xs text-white/85">
        Voimassa vain ravintolassa {restaurantName || ''}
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
