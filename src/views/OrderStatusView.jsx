import {useEffect, useState} from 'react';
import {useLocation} from 'react-router';

const DEFAULT_API_BASE = 'http://127.0.0.1:3000/api/v1';

/**
 * Allows guests and logged-in users to check order status by order_id.
 * @param {{ initialOrderId?: string | number }} props
 */
export default function OrderStatusView({initialOrderId = ''}) {
  const {search} = useLocation();
  const queryOrderId = new URLSearchParams(search).get('orderId');
  const [orderIdInput, setOrderIdInput] = useState(
    String(
      queryOrderId !== null
        ? queryOrderId
        : initialOrderId || localStorage.getItem('lastOrderId') || '',
    ),
  );
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  async function fetchOrder(idToSearch) {
    const trimmed = String(idToSearch || '').trim();
    if (!trimmed) {
      setError('Syötä tilausnumero.');
      return;
    }

    setLoading(true);
    setError('');
    setOrder(null);

    try {
      const res = await fetch(
        `${DEFAULT_API_BASE}/orders/${encodeURIComponent(trimmed)}`,
      );
      const payload = await res.json();

      if (!res.ok) {
        setError(payload?.message || 'Tilausta ei löytynyt.');
        return;
      }

      setOrder(payload.data || payload);
    } catch (err) {
      console.error('Failed to fetch order status:', err);
      setError('Yhteysvirhe palvelimeen.');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    if (orderIdInput) {
      fetchOrder(orderIdInput);
    }
  }, []);

  function handleSubmit(e) {
    e.preventDefault();
    fetchOrder(orderIdInput);
  }

  return (
    <section className="mx-auto my-6 w-[calc(100%_-_2rem)] max-w-lg rounded-2xl bg-[#9c8f82] p-4 text-white sm:p-6">
      <h1 className="mb-1 text-xl font-semibold">Seuraa tilausta</h1>
      <p className="mb-4 text-xs text-white/85">
        Syötä tilausnumero, jonka sait tilausvahvistuksen yhteydessä.
      </p>

      <form onSubmit={handleSubmit} className="flex gap-2 text-sm">
        <input
          type="number"
          min="1"
          placeholder="Tilausnumero (esim. 1)"
          value={orderIdInput}
          onChange={(e) => setOrderIdInput(e.target.value)}
          className="min-w-0 flex-1 rounded-lg bg-[#dedad3] px-3 py-2 text-[#222222] placeholder-[#555555]"
        />
        <button
          type="submit"
          disabled={loading}
          className="rounded-xl bg-[#222222] px-4 py-2 font-semibold text-white hover:opacity-90 disabled:opacity-50"
        >
          {loading ? 'Haetaan...' : 'Hae'}
        </button>
      </form>

      {error && <p className="mt-3 text-sm text-amber-200">{error}</p>}

      {order && (
        <div className="mt-4 rounded-xl bg-[#dedad3] p-4 text-[#222222]">
          <div className="flex items-baseline justify-between">
            <span className="text-xs font-semibold text-[#555555]">
              Tilaus #{order.order_id}
            </span>
            {order.created_at && (
              <span className="text-xs text-[#555555]">
                {new Date(order.created_at).toLocaleString('fi-FI')}
              </span>
            )}
          </div>

          <p className="mt-1 text-lg font-bold">Tila: {order.status_fi}</p>

          {order.delivery_address && (
            <p className="mt-2 text-xs text-[#444444]">
              Toimitusosoite: {order.delivery_address}
            </p>
          )}

          {Array.isArray(order.items) && order.items.length > 0 && (
            <ul className="mt-3 border-t border-black/15 pt-2 text-xs">
              {order.items.map((item, idx) => (
                <li
                  key={item.order_item_id ?? idx}
                  className="flex justify-between py-0.5"
                >
                  <span>
                    {item.quantity} × {item.name_fi || `Tuote #${item.food_id}`}
                  </span>
                </li>
              ))}
            </ul>
          )}

          {order.total_price != null && (
            <p className="mt-2 border-t border-black/15 pt-2 text-sm font-semibold">
              Yhteensä: {Number(order.total_price).toFixed(2)} €
            </p>
          )}
        </div>
      )}
    </section>
  );
}
