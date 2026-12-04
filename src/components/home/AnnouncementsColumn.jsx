import {useEffect, useState} from 'react';

const DEFAULT_API_BASE = 'http://127.0.0.1:3000/api/v1';

function getAnnouncementsUrl(restaurantId) {
  if (import.meta.env.VITE_ANNOUNCEMENTS_API) {
    const base = import.meta.env.VITE_ANNOUNCEMENTS_API.replace(/\/$/, '');
    return `${base}/${restaurantId}`;
  }

  const rawRestaurantApi =
    import.meta.env.VITE_RESTAURANT_API || `${DEFAULT_API_BASE}/restaurants`;
  const apiRoot = rawRestaurantApi.replace(/\/restaurants\/?$/, '');
  return `${apiRoot}/announcement/${restaurantId}`;
}

export default function AnnouncementsColumn({restaurantId}) {
  const [announcements, setAnnouncements] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!restaurantId) return;

    let ignore = false;

    async function loadAnnouncements() {
      setLoading(true);
      setError('');

      try {
        const res = await fetch(getAnnouncementsUrl(restaurantId));
        const payload = await res.json();

        if (ignore) return;

        if (!res.ok) {
          setError(payload.message || 'Tiedotteiden lataus epäonnistui.');
          setAnnouncements([]);
          return;
        }

        const list = Array.isArray(payload)
          ? payload
          : Array.isArray(payload.data)
            ? payload.data
            : [];

        setAnnouncements(list);
      } catch (err) {
        if (!ignore) {
          console.error('Failed to fetch announcements:', err);
          setError('Yhteysvirhe tiedotteiden palvelimeen.');
          setAnnouncements([]);
        }
      } finally {
        if (!ignore) {
          setLoading(false);
        }
      }
    }

    loadAnnouncements();
    return () => {
      ignore = true;
    };
  }, [restaurantId]);

  return (
    <section
      className="rounded-2xl bg-[#9c8f82] p-4 text-white"
      aria-label="Tiedotteet"
    >
      <h2 className="mb-1 text-xl font-semibold">Tiedotteet</h2>

      {loading && (
        <p className="mt-2 text-sm text-white/85">Ladataan tiedotteita...</p>
      )}

      {!loading && error && (
        <p className="mt-2 text-sm text-amber-200">{error}</p>
      )}

      {!loading && !error && announcements.length === 0 && (
        <p className="mt-2 text-sm text-white/85">
          Ei aktiivisia tiedotteita tällä hetkellä.
        </p>
      )}

      {!loading && !error && announcements.length > 0 && (
        <div className="mt-2 max-h-96 overflow-y-auto pr-1">
          {announcements.map((notice, idx) => {
            const id = notice.announcement_id ?? notice.id ?? idx;
            const dateLabel =
              notice.date || notice.created_at || notice.published_at || '';
            const text =
              notice.text ||
              notice.message_fi ||
              notice.description_fi ||
              notice.content_fi ||
              notice.message ||
              notice.description ||
              notice.content ||
              '';

            return (
              <article
                key={id}
                className="mb-3.5 border-b border-white/25 pb-3.5 last:mb-0 last:border-b-0 last:pb-0"
              >
                {dateLabel && (
                  <div className="mb-1 text-sm font-bold">{dateLabel}</div>
                )}
                <p className="text-sm leading-relaxed">{text}</p>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}

