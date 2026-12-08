import {useEffect, useMemo, useState} from 'react';
import {Link} from 'react-router';
import {useCart} from '../contexts/cartContext';
import {useRestaurant} from '../contexts/restaurantContext';
import {useUserContext} from '../hooks/contextHooks';

const ORDERS_API_URL =
  import.meta.env.VITE_ORDERS_API || 'http://127.0.0.1:3000/api/v1/orders';

const PAYMENT_METHODS = [
  {
    id: 'mobilepay',
    label: 'MobilePay',
    detail: 'Maksa nopeasti puhelinnumerolla',
  },
  {
    id: 'card',
    label: 'Maksukortti (Visa / Mastercard)',
    detail: 'Pankki- tai luottokortti',
  },
  {
    id: 'online-bank',
    label: 'Verkkopankki',
    detail: 'Nordea, OP, Danske Bank, S-Pankki',
  },
  {
    id: 'cash-pickup',
    label: 'Maksu noudettaessa / ovella',
    detail: 'Kortti tai käteinen toimituksen yhteydessä',
  },
];

function getItemId(item) {
  return item?.food_id ?? item?.id;
}

function getItemName(item) {
  return (
    item?.name_fi || item?.name_eng || item?.name || `Tuote #${getItemId(item)}`
  );
}

/**
 * Displays cart contents and collects delivery and payment details for an order.
 *
 * @component
 * @param {Object} props - Component props.
 * @param {Object|null} [props.user=null] - Optional user override.
 * @param {Function} [props.onSubmitOrder] - Optional order submission callback.
 * @param {Function} [props.onGoToOrderHistory] - Optional navigation callback.
 * @returns {JSX.Element} Shopping cart and order form.
 */
export default function CartView({
  user: propUser = null,
  onSubmitOrder,
  onGoToOrderHistory,
}) {
  const {items, changeQuantity, clearCart} = useCart();
  const {selectedRestaurantId} = useRestaurant();
  const {user: contextUser} = useUserContext();
  const user = propUser ?? contextUser;

  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [address, setAddress] = useState('');
  const [postalCode, setPostalCode] = useState('');
  const [city, setCity] = useState('');
  const [phone, setPhone] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('mobilepay');
  const [autofillUsed, setAutofillUsed] = useState(false);
  const [formError, setFormError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [orderSubmitted, setOrderSubmitted] = useState(false);
  const [submittedOrderId, setSubmittedOrderId] = useState(null);

  const isLoggedIn = Boolean(user);

  const totalPrice = useMemo(
    () =>
      items.reduce(
        (sum, item) =>
          sum + Number(item.price || 0) * Number(item.quantity || 1),
        0,
      ),
    [items],
  );

  useEffect(() => {
    if (!user) return;
    setFirstName(
      (prev) => prev || user.first_name || user.name || user.full_name || '',
    );
    setLastName((prev) => prev || user.last_name || user.lastname || '');
    setEmail((prev) => prev || user.email || '');
    setAddress((prev) => prev || user.address || user.street_address || '');
    setPostalCode((prev) => prev || user.postal_code || user.zip || '');
    setCity((prev) => prev || user.city || '');
    setPhone((prev) => prev || user.phone || user.phone_number || '');
  }, [user]);

  function handleAutofillFromProfile() {
    if (!user) return;
    setFirstName(user.first_name || user.name || user.full_name || '');
    setLastName(user.last_name || user.lastname || '');
    setEmail(user.email || '');
    setAddress(user.address || user.street_address || '');
    setPostalCode(user.postal_code || user.zip || '');
    setCity(user.city || '');
    setPhone(user.phone || user.phone_number || '');
    setAutofillUsed(true);
    setFormError('');
  }

  async function handleOrderSubmit(e) {
    e.preventDefault();
    setFormError('');

    if (items.length === 0) {
      setFormError('Ostoskori on tyhjä.');
      return;
    }

    if (
      !firstName.trim() ||
      !lastName.trim() ||
      !email.trim() ||
      !address.trim() ||
      !city.trim()
    ) {
      setFormError(
        'Täytä etunimi, sukunimi, sähköposti, katuosoite ja postitoimipaikka.',
      );
      return;
    }

    const mappedItems = items.map((item) => ({
      food_id: Number(getItemId(item)),
      quantity: Number(item.quantity || 1),
      price: Number(item.price || 0),
    }));

    const payload = {
      restaurantId: Number(selectedRestaurantId || 1),
      items: mappedItems,
      totalPrice,
      firstName: firstName.trim(),
      lastName: lastName.trim(),
      email: email.trim(),
      customerName: `${firstName.trim()} ${lastName.trim()}`,
      address: address.trim(),
      postalCode: postalCode.trim(),
      city: city.trim(),
      phone: phone.trim(),
      paymentMethod,
    };

    setSubmitting(true);
    try {
      let createdOrder = null;

      if (onSubmitOrder) {
        createdOrder = await onSubmitOrder(payload);
      } else {
        const token = localStorage.getItem('token');
        if (user && !token) {
          throw new Error(
            'Kirjautuminen on vanhentunut. Kirjaudu uudelleen ennen tilaamista.',
          );
        }

        const headers = {'Content-Type': 'application/json'};
        if (token) {
          headers.Authorization = `Bearer ${token}`;
        }

        const res = await fetch(ORDERS_API_URL, {
          method: 'POST',
          headers,
          credentials: 'include',
          body: JSON.stringify(payload),
        });

        const data = await res.json().catch(() => ({}));
        if (!res.ok) {
          throw new Error(data.message || 'Tilauksen lähetys epäonnistui.');
        }
        createdOrder = data;
      }

      const orderId =
        createdOrder?.order_id ??
        createdOrder?.id ??
        createdOrder?.order?.order_id ??
        createdOrder?.order?.id ??
        createdOrder?.data?.order_id ??
        createdOrder?.data?.id;

      if (orderId != null) {
        localStorage.setItem('lastOrderId', String(orderId));
      }

      clearCart();
      setSubmittedOrderId(orderId == null ? null : String(orderId));
      setOrderSubmitted(true);
    } catch (err) {
      setFormError(err?.message || 'Tilauksen lähetys epäonnistui.');
    } finally {
      setSubmitting(false);
    }
  }

  if (orderSubmitted) {
    return (
      <section className="mx-auto my-6 max-w-xl rounded-2xl bg-[#9c8f82] p-6 text-white">
        <h1 className="mb-2 text-2xl font-semibold">Kiitos tilauksesta!</h1>
        <p className="mb-5 text-sm leading-relaxed text-white/95">
        Tilaustiedot on lähetetty sähköpostiisi tai viestillä puhelinnumeroosi.
        </p>
        <p className="mb-5 text-sm leading-relaxed text-white/95">
          Tilausnumerosi:{' '}
          <strong>{submittedOrderId || 'Tilausnumeroa ei saatu'}</strong>
        </p>
        <p className="mb-5 text-sm leading-relaxed text-white/95">
          Seuraa tilaustasi{' '}
          <Link
            to={`/order-status?orderId=${encodeURIComponent(submittedOrderId ?? '')}`}
            className="font-semibold underline underline-offset-2"
          >
            täältä
          </Link>
          .
        </p>
        {onGoToOrderHistory && (
          <button
            type="button"
            onClick={onGoToOrderHistory}
            className="rounded-xl bg-[#dedad3] px-4 py-2.5 text-sm font-semibold text-[#222222] hover:opacity-90"
          >
            Siirry tilaushistoriaan
          </button>
        )}
      </section>
    );
  }

  return (
    <div className="mx-auto my-6 grid max-w-4xl gap-6 md:grid-cols-2">
      {/* Left column: Cart items */}
      <section className="rounded-2xl bg-[#9c8f82] p-5 text-white">
        <h1 className="mb-3 text-xl font-semibold">Ostoskori</h1>

        {items.length === 0 ? (
          <p className="text-sm text-white/85">Ostoskorisi on tyhjä.</p>
        ) : (
          <>
            <ul className="flex flex-col gap-3">
              {items.map((item) => {
                const id = getItemId(item);
                const name = getItemName(item);

                return (
                  <li
                    key={id ?? name}
                    className="flex items-center justify-between rounded-xl bg-[#dedad3] p-3 text-[#222222]"
                  >
                    <div>
                      <p className="font-semibold">{name}</p>
                      <p className="text-xs text-[#444444]">
                        {Number(item.price || 0).toFixed(2)} € / kpl
                      </p>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => changeQuantity(id, -1)}
                        className="h-7 w-7 rounded-lg bg-[#9c8f82] font-bold text-white"
                        aria-label={`Vähennä ${name}`}
                      >
                        −
                      </button>
                      <span className="w-6 text-center text-sm font-semibold">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => changeQuantity(id, 1)}
                        className="h-7 w-7 rounded-lg bg-[#9c8f82] font-bold text-white"
                        aria-label={`Lisää ${name}`}
                      >
                        +
                      </button>
                    </div>
                  </li>
                );
              })}
            </ul>

            <div className="mt-4 flex items-center justify-between border-t border-white/25 pt-3 text-base font-semibold">
              <span>Yhteensä</span>
              <span>{totalPrice.toFixed(2)} €</span>
            </div>
          </>
        )}
      </section>

      {/* Right column: Delivery details & mock payment */}
      <form
        onSubmit={handleOrderSubmit}
        className="rounded-2xl bg-[#9c8f82] p-5 text-white"
      >
        <h2 className="mb-3 text-xl font-semibold">Toimitus ja maksu</h2>

        {isLoggedIn && (
          <div className="mb-4 rounded-xl bg-[#dedad3] p-3 text-[#222222]">
            <p className="mb-2 text-xs font-medium">
              Olet kirjautunut sisään. Täytetäänkö yhteys- ja osoitetiedot
              profiilistasi?
            </p>
            <button
              type="button"
              onClick={handleAutofillFromProfile}
              className="rounded-lg bg-[#222222] px-3 py-1.5 text-xs font-semibold text-white hover:opacity-90"
            >
              {autofillUsed
                ? 'Tiedot täytetty profiilista'
                : 'Täytä omat tiedot automaattisesti'}
            </button>
          </div>
        )}

        <div className="flex flex-col gap-2.5 text-sm">
          <div className="grid grid-cols-2 gap-2">
            <input
              type="text"
              name="firstName"
              autoComplete="given-name"
              placeholder="Etunimi *"
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
              required
              className="rounded-lg bg-[#dedad3] px-3 py-2 text-[#222222] placeholder-[#555555]"
            />
            <input
              type="text"
              name="lastName"
              autoComplete="family-name"
              placeholder="Sukunimi *"
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
              required
              className="rounded-lg bg-[#dedad3] px-3 py-2 text-[#222222] placeholder-[#555555]"
            />
          </div>
          <input
            type="email"
            name="email"
            autoComplete="email"
            placeholder="Sähköposti *"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="rounded-lg bg-[#dedad3] px-3 py-2 text-[#222222] placeholder-[#555555]"
          />
          <input
            type="text"
            name="address"
            autoComplete="street-address"
            placeholder="Katuosoite *"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            required
            className="rounded-lg bg-[#dedad3] px-3 py-2 text-[#222222] placeholder-[#555555]"
          />
          <div className="grid grid-cols-2 gap-2">
            <input
              type="text"
              name="postalCode"
              autoComplete="postal-code"
              placeholder="Postinumero"
              value={postalCode}
              onChange={(e) => setPostalCode(e.target.value)}
              className="rounded-lg bg-[#dedad3] px-3 py-2 text-[#222222] placeholder-[#555555]"
            />
            <input
              type="text"
              name="city"
              autoComplete="address-level2"
              placeholder="Kaupunki *"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              required
              className="rounded-lg bg-[#dedad3] px-3 py-2 text-[#222222] placeholder-[#555555]"
            />
          </div>
          <input
            type="tel"
            name="phone"
            autoComplete="tel"
            placeholder="Puhelinnumero"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="rounded-lg bg-[#dedad3] px-3 py-2 text-[#222222] placeholder-[#555555]"
          />
        </div>

        <fieldset className="mt-4">
          <legend className="mb-2 text-sm font-semibold">
            Maksutapa (demo)
          </legend>
          <div className="flex flex-col gap-2">
            {PAYMENT_METHODS.map((method) => (
              <label
                key={method.id}
                className="flex cursor-pointer items-start gap-2.5 rounded-xl bg-[#dedad3] p-2.5 text-[#222222]"
              >
                <input
                  type="radio"
                  name="paymentMethod"
                  value={method.id}
                  checked={paymentMethod === method.id}
                  onChange={() => setPaymentMethod(method.id)}
                  className="mt-1"
                />
                <span className="text-xs">
                  <strong className="block text-sm">{method.label}</strong>
                  {method.detail}
                </span>
              </label>
            ))}
          </div>
        </fieldset>

        {formError && (
          <p className="mt-3 text-sm text-amber-200">{formError}</p>
        )}

        <button
          type="submit"
          disabled={submitting || items.length === 0}
          className="mt-4 w-full rounded-xl bg-[#222222] py-3 text-sm font-semibold text-white hover:opacity-90 disabled:opacity-50"
        >
          {submitting ? 'Lähetetään tilausta...' : 'Maksa ja tilaa'}
        </button>
      </form>
    </div>
  );
}
