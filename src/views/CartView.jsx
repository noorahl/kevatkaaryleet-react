import {useMemo, useState} from 'react';

const PAYMENT_METHODS = [
  {
    id: 'mobilepay',
    label: 'MobilePay',
    detail: 'Maksa nopeasti puhelinnumerolla (simuloitu)',
  },
  {
    id: 'card',
    label: 'Maksukortti (Visa / Mastercard)',
    detail: 'Pankki- tai luottokortti (simuloitu)',
  },
  {
    id: 'online-bank',
    label: 'Verkkopankki',
    detail: 'Nordea, OP, Danske Bank, S-Pankki (simuloitu)',
  },
  {
    id: 'cash-pickup',
    label: 'Maksu noudettaessa / ovella',
    detail: 'Kortti tai käteinen toimituksen yhteydessä',
  },
];

/**
 * Shopping cart and simulated checkout view.
 * @param {{
 *   items?: Array<{ id: number|string, name: string, price: number, quantity: number }>,
 *   user?: { name?: string, full_name?: string, address?: string, street_address?: string, postal_code?: string, city?: string, phone?: string } | null,
 *   onUpdateQuantity?: (id: number|string, delta: number) => void,
 *   onClearCart?: () => void,
 *   onSubmitOrder?: (orderPayload: object) => Promise<void> | void,
 *   onGoToOrderHistory?: () => void,
 * }} props
 */
export default function CartView({
  items = [],
  user = null,
  onUpdateQuantity,
  onClearCart,
  onSubmitOrder,
  onGoToOrderHistory,
}) {
  const [customerName, setCustomerName] = useState('');
  const [address, setAddress] = useState('');
  const [postalCode, setPostalCode] = useState('');
  const [city, setCity] = useState('');
  const [phone, setPhone] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('mobilepay');
  const [autofillUsed, setAutofillUsed] = useState(false);
  const [formError, setFormError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [orderSubmitted, setOrderSubmitted] = useState(false);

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

  function handleAutofillFromProfile() {
    if (!user) return;
    setCustomerName(user.name || user.full_name || '');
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

    if (!customerName.trim() || !address.trim() || !city.trim()) {
      setFormError('Täytä vähintään nimi, katuosoite ja postitoimipaikka.');
      return;
    }

    setSubmitting(true);
    try {
      if (onSubmitOrder) {
        await onSubmitOrder({
          items,
          totalPrice,
          customerName: customerName.trim(),
          address: address.trim(),
          postalCode: postalCode.trim(),
          city: city.trim(),
          phone: phone.trim(),
          paymentMethod,
        });
      }

      if (onClearCart) {
        onClearCart();
      }
      setOrderSubmitted(true);
    } catch (err) {
      setFormError(err?.message || 'Tilauksen lähetys epäonnistui.');
    } finally {
      setSubmitting(false);
    }
  }

  if (orderSubmitted) {
    return (
      <section className="mx-auto max-w-xl rounded-2xl bg-[#9c8f82] p-6 text-white">
        <h1 className="mb-2 text-2xl font-semibold">Kiitos tilauksesta!</h1>
        <p className="mb-5 text-sm leading-relaxed text-white/95">
          Voit seurata tilauksesi kulkua sähköpostistasi tai tilaushistoriasta.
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
    <div className="mx-auto grid max-w-4xl gap-6 md:grid-cols-2">
      {/* Left column: Cart items */}
      <section className="rounded-2xl bg-[#9c8f82] p-5 text-white">
        <h1 className="mb-3 text-xl font-semibold">Ostoskori</h1>

        {items.length === 0 ? (
          <p className="text-sm text-white/85">Ostoskorisi on tyhjä.</p>
        ) : (
          <>
            <ul className="flex flex-col gap-3">
              {items.map((item) => (
                <li
                  key={item.id}
                  className="flex items-center justify-between rounded-xl bg-[#dedad3] p-3 text-[#222222]"
                >
                  <div>
                    <p className="font-semibold">{item.name}</p>
                    <p className="text-xs text-[#444444]">
                      {Number(item.price).toFixed(2)} € / kpl
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    {onUpdateQuantity && (
                      <>
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(item.id, -1)}
                          className="h-7 w-7 rounded-lg bg-[#9c8f82] font-bold text-white"
                          aria-label={`Vähennä ${item.name}`}
                        >
                          −
                        </button>
                        <span className="w-6 text-center text-sm font-semibold">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(item.id, 1)}
                          className="h-7 w-7 rounded-lg bg-[#9c8f82] font-bold text-white"
                          aria-label={`Lisää ${item.name}`}
                        >
                          +
                        </button>
                      </>
                    )}
                  </div>
                </li>
              ))}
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
              Olet kirjautunut sisään. Täytetäänkö nimi ja osoitetiedot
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
          <input
            type="text"
            placeholder="Nimi *"
            value={customerName}
            onChange={(e) => setCustomerName(e.target.value)}
            className="rounded-lg bg-[#dedad3] px-3 py-2 text-[#222222] placeholder-[#555555]"
          />
          <input
            type="text"
            placeholder="Katuosoite *"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            className="rounded-lg bg-[#dedad3] px-3 py-2 text-[#222222] placeholder-[#555555]"
          />
          <div className="grid grid-cols-2 gap-2">
            <input
              type="text"
              placeholder="Postinumero"
              value={postalCode}
              onChange={(e) => setPostalCode(e.target.value)}
              className="rounded-lg bg-[#dedad3] px-3 py-2 text-[#222222] placeholder-[#555555]"
            />
            <input
              type="text"
              placeholder="Kaupunki *"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              className="rounded-lg bg-[#dedad3] px-3 py-2 text-[#222222] placeholder-[#555555]"
            />
          </div>
          <input
            type="tel"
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
