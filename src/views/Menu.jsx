import {useEffect, useMemo, useState} from 'react';
import {useRestaurant} from '../contexts/restaurantContext';
import {useCart} from '../contexts/cartContext';
import {useUserContext} from '../hooks/contextHooks';

const RAW_MENU_API = import.meta.env.VITE_MENU_API || '/api/v1/menu/1';
const MENU_BASE_URL = RAW_MENU_API.replace(/\/\d+\/?$/, '');

// Images are served from the same origin as the site unless the API
// URL is absolute, in which case use that API's origin.
function getImageBaseUrl(menuApiUrl) {
  try {
    return new URL(menuApiUrl).origin;
  } catch {
    return '';
  }
}

const IMAGE_BASE_URL = getImageBaseUrl(MENU_BASE_URL);
/**
 * Groups menu dishes by category.
 *
 * @param {Array<Object>} foods - Dishes returned by the menu API.
 * @returns {Array<Object>} Category groups containing their dishes.
 */
function groupByCategory(foods) {
  const categories = new Map();

  for (const food of foods) {
    const categoryId = food.category_id ?? 'other';
    if (!categories.has(categoryId)) {
      categories.set(categoryId, {
        categoryId,
        name:
          food.category_name_fi ||
          food.category_name_eng ||
          `Kategoria ${categoryId}`,
        dishes: [],
      });
    }
    categories.get(categoryId).dishes.push(food);
  }

  return Array.from(categories.values());
}

/**
 * Extracts dietary restriction codes from a dish.
 *
 * @param {Object} dish - Dish data.
 * @returns {Array<string>} Unique restriction codes.
 */
function getRestrictionCodes(dish) {
  const found = new Set();

  const addToken = (val) => {
    if (val == null) return;
    const str = String(val).trim().toLowerCase();
    if (!str) return;

    if (str === 'l' || str.includes('lactose') || str.includes('laktoosi')) {
      found.add('l');
    } else if (
      str === 'g' ||
      str.includes('gluten') ||
      str.includes('gluteeni')
    ) {
      found.add('g');
    } else if (
      str === 'v' ||
      str.includes('vegan') ||
      str.includes('vegaani')
    ) {
      found.add('v');
    } else if (/^[lgv]+$/i.test(str)) {
      for (const ch of str) found.add(ch);
    }
  };

  const rawList =
    dish.restrictions ?? dish.dietary_restrictions ?? dish.dietary ?? null;

  if (Array.isArray(rawList)) {
    for (const item of rawList) {
      if (typeof item === 'string') {
        item.split(/[\s,;|/]+/).forEach(addToken);
      } else if (item && typeof item === 'object') {
        addToken(item.code ?? item.restriction ?? item.name);
      } else {
        addToken(item);
      }
    }
  } else if (typeof rawList === 'string') {
    rawList.split(/[\s,;|/]+/).forEach(addToken);
  }

  if (Boolean(dish.lactose_free ?? dish.is_lactose_free)) found.add('l');
  if (Boolean(dish.gluten_free ?? dish.is_gluten_free)) found.add('g');
  if (Boolean(dish.vegan ?? dish.is_vegan)) found.add('v');

  return Array.from(found);
}

/**
 * Displays the restaurant menu with filtering, favorites and cart controls.
 *
 * @component
 * @returns {JSX.Element} Menu page.
 */
export default function MenuView() {
  const {selectedRestaurantId} = useRestaurant();
  const {items, changeQuantity, removeItem} = useCart();
  const {user} = useUserContext();

  const [restriction, setRestriction] = useState('');
  const [foods, setFoods] = useState([]);
  const [status, setStatus] = useState('Ladataan ruokalistaa...');
  const [favorites, setFavorites] = useState(() => new Set());
  const [pendingFavorites, setPendingFavorites] = useState(() => new Set());
  const [favoriteError, setFavoriteError] = useState('');
  const [favoriteLoading, setFavoriteLoading] = useState(false);
  const [showLikedOnly, setShowLikedOnly] = useState(false);
  const [favoriteViewMessage, setFavoriteViewMessage] = useState('');

  const quantities = useMemo(() => {
    const map = new Map();
    for (const item of items) {
      map.set(Number(item.food_id), item.quantity);
    }
    return map;
  }, [items]);

  useEffect(() => {
    let ignore = false;

    async function loadMenu() {
      setStatus('Ladataan ruokalistaa...');
      setFoods([]);

      const url = new URL(
        `${MENU_BASE_URL}/${selectedRestaurantId}`,
        window.location.origin,
      );
      if (restriction) {
        url.searchParams.set('restriction', restriction);
      }

      try {
        const res = await fetch(url);
        const payload = await res.json();

        if (ignore) return;

        if (!res.ok) {
          setStatus(payload.message || 'Ruokalistaa ei voitu ladata.');
          return;
        }

        const list = Array.isArray(payload)
          ? payload
          : Array.isArray(payload.data)
            ? payload.data
            : [];

        if (list.length === 0) {
          setStatus('Valinnalla ei löytynyt ruokia.');
          return;
        }

        setFoods(list);
        setStatus('');
      } catch (err) {
        if (!ignore) {
          console.error('Failed to fetch menu:', err);
          setStatus('Yhteysvirhe palvelimeen.');
        }
      }
    }

    loadMenu();
    return () => {
      ignore = true;
    };
  }, [selectedRestaurantId, restriction]);

  useEffect(() => {
    let ignore = false;

    async function loadFavorites() {
      const token = localStorage.getItem('token');
      if (!user || !token) {
        setFavorites(new Set());
        setFavoriteError('');
        setFavoriteLoading(false);
        return;
      }

      setFavoriteLoading(true);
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

        setFavorites(new Set(payload.data.map((food) => Number(food.food_id))));
        setFavoriteError('');
      } catch (error) {
        if (!ignore) {
          setFavoriteError(error.message || 'Suosikkeja ei voitu ladata.');
        }
      } finally {
        if (!ignore) {
          setFavoriteLoading(false);
        }
      }
    }

    loadFavorites();
    return () => {
      ignore = true;
    };
  }, [user]);

  const visibleFoods = useMemo(
    () =>
      showLikedOnly
        ? foods.filter((food) => favorites.has(Number(food.food_id)))
        : foods,
    [foods, favorites, showLikedOnly],
  );
  const categories = useMemo(
    () => groupByCategory(visibleFoods),
    [visibleFoods],
  );
  const priorityImageId = visibleFoods.find((food) => food.image_url)?.food_id;

  function toggleLikedFilter() {
    if (!user || !localStorage.getItem('token')) {
      if (showLikedOnly) {
        setShowLikedOnly(false);
        setFavoriteViewMessage('');
        return;
      }

      setShowLikedOnly(true);
      setFavoriteViewMessage(
        'Sinun täytyy kirjautua sisään nähdäksesi tykkäämäsi ruoat.',
      );
      return;
    }

    setFavoriteViewMessage('');
    setShowLikedOnly((previous) => !previous);
  }

  async function toggleFavorite(foodId) {
    if (!user) {
      window.alert('Kirjaudu tai rekisteröidy tallentaaksesi suosikit.');
      return;
    }

    const token = localStorage.getItem('token');
    if (!token) {
      setFavoriteError('Kirjaudu uudelleen tallentaaksesi suosikit.');
      return;
    }

    const normalizedFoodId = Number(foodId);
    if (pendingFavorites.has(normalizedFoodId)) return;

    const isFavorite = favorites.has(normalizedFoodId);
    setPendingFavorites((previous) => new Set(previous).add(normalizedFoodId));
    setFavoriteError('');

    try {
      const res = await fetch(
        `${MENU_BASE_URL}/like/${encodeURIComponent(normalizedFoodId)}`,
        {
          method: isFavorite ? 'DELETE' : 'POST',
          headers: {Authorization: `Bearer ${token}`},
        },
      );
      const payload = await res.json();

      if (!res.ok) {
        throw new Error(payload.message || 'Suosikkia ei voitu päivittää.');
      }

      setFavorites((previous) => {
        const next = new Set(previous);
        if (isFavorite) {
          next.delete(normalizedFoodId);
        } else {
          next.add(normalizedFoodId);
        }
        return next;
      });
    } catch (error) {
      setFavoriteError(error.message || 'Suosikkia ei voitu päivittää.');
    } finally {
      setPendingFavorites((previous) => {
        const next = new Set(previous);
        next.delete(normalizedFoodId);
        return next;
      });
    }
  }

  return (
    <section
      className="mx-auto my-6 min-h-screen w-[90%] rounded-[18px] bg-[#ece8e1] px-8 pt-6 pb-10 font-sans text-[#1d1b18]"
      aria-label="Ruokalista"
    >
      <nav
        className="mb-5 flex flex-wrap justify-center gap-10"
        aria-label="Ruokakategoriat"
      >
        {categories.map((cat) => (
          <a
            key={cat.categoryId}
            href={`#category-${cat.categoryId}`}
            className="relative inline-block text-[1.15rem] font-bold text-[#1d1b18] after:absolute after:bottom-[-0.3rem] after:left-0 after:h-0.5 after:w-full after:origin-left after:scale-x-0 after:bg-current after:content-[''] after:transition-transform after:duration-200 hover:after:scale-x-100 focus-visible:after:scale-x-100 motion-reduce:after:transition-none"
          >
            {cat.name}
          </a>
        ))}
      </nav>

      <div className="mb-5 flex flex-wrap items-center justify-between gap-4 text-[0.9rem]">
        <button
          type="button"
          onClick={toggleLikedFilter}
          aria-pressed={showLikedOnly}
          className={`inline-flex items-center gap-2 rounded-xl px-5 py-3 font-bold text-white shadow-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1d1b18] ${
            showLikedOnly
              ? 'bg-[#b86d14] hover:bg-[#96580f]'
              : 'bg-[#f4901a] hover:bg-[#d9790d]'
          }`}
        >
          <span aria-hidden="true">
            {showLikedOnly && (!user || !localStorage.getItem('token'))
              ? '←'
              : '★'}
          </span>
          {showLikedOnly && (!user || !localStorage.getItem('token'))
            ? 'Takaisin ruokalistaan'
            : 'Suosikkiruoat'}
        </button>
        <div className="flex items-center gap-2">
          <label htmlFor="restriction-select">Ruokavalio:</label>
          <select
            id="restriction-select"
            value={restriction}
            onChange={(e) => setRestriction(e.target.value)}
            className="rounded-md border border-[#c5beb4] bg-white px-[0.6rem] py-[0.35rem]"
          >
            <option value="">Kaikki</option>
            <option value="L">Laktoositon (L)</option>
            <option value="G">Gluteeniton (G)</option>
            <option value="V">Vegaaninen (V)</option>
          </select>
        </div>
      </div>

      {status && <p className="menu-status">{status}</p>}
      {favoriteViewMessage && (
        <p className="menu-status" role="status">
          {favoriteViewMessage}
        </p>
      )}
      {favoriteError && (
        <p className="menu-status" role="alert">
          {favoriteError}
        </p>
      )}
      {showLikedOnly &&
        user &&
        !status &&
        !favoriteLoading &&
        !favoriteError &&
        visibleFoods.length === 0 && (
          <p className="menu-status" role="status">
            Et ole vielä lisännyt suosikkeja.
          </p>
        )}
      {showLikedOnly && favoriteLoading && (
        <p className="menu-status" role="status">
          Ladataan suosikkeja...
        </p>
      )}

      {categories.map((cat) => (
        <div
          key={cat.categoryId}
          id={`category-${cat.categoryId}`}
          className="mt-8"
        >
          <h2 className="mb-4 text-xl font-bold">{cat.name}</h2>

          <div className="grid grid-cols-1 gap-6 min-[601px]:grid-cols-2 min-[901px]:grid-cols-3">
            {cat.dishes.map((dish) => {
              const id = dish.food_id;
              const isPriorityImage =
                Boolean(dish.image_url) && id === priorityImageId;
              const qty = quantities.get(Number(id)) || 0;
              const normalizedId = Number(id);
              const isFav = favorites.has(normalizedId);
              const title =
                dish.name_fi || dish.name_eng || dish.name || 'Ruoka';
              const desc =
                dish.description_fi || dish.description_eng || dish.description;
              const codes = getRestrictionCodes(dish);
              const effectivePrice =
                dish.effective_price ?? dish.discounted_price ?? dish.price;
              const originalPrice = dish.original_price ?? dish.price;
              const isDiscounted =
                dish.is_discounted === true ||
                dish.is_discounted === 1 ||
                (effectivePrice != null &&
                  originalPrice != null &&
                  Number(effectivePrice) < Number(originalPrice));
              const discountBadge =
                dish.discount_badge ||
                (dish.discount_title
                  ? `Alennus - ${dish.discount_title}`
                  : 'Alennettu');

              return (
                <article key={id ?? title} data-food-id={id}>
                  <div className="relative h-[180px] w-full overflow-hidden rounded-lg bg-[#9e9384]">
                    {dish.image_url && (
                      <img
                        src={
                          dish.image_url.startsWith('http')
                            ? dish.image_url
                            : `${IMAGE_BASE_URL}${dish.image_url}`
                        }
                        alt={title}
                        loading={isPriorityImage ? 'eager' : 'lazy'}
                        fetchPriority={isPriorityImage ? 'high' : undefined}
                        decoding="async"
                        className="block h-full w-full object-cover"
                      />
                    )}

                    <button
                      type="button"
                      disabled={pendingFavorites.has(normalizedId)}
                      className={`absolute top-[0.7rem] left-3 cursor-pointer border-0 bg-transparent p-0 text-[1.35rem] leading-none  [-webkit-text-stroke:1px_#f39c12] ${
                        isFav ? 'text-[#f39c12]' : 'text-white'
                      }`}
                      onClick={() => toggleFavorite(id)}
                      aria-label={
                        isFav
                          ? `${title} pois suosikeista`
                          : `${title} suosikkeihin`
                      }
                      aria-pressed={isFav}
                    >
                      ★
                    </button>

                    {isDiscounted && (
                      <span
                        className="absolute top-[0.7rem] right-3 rounded-full bg-[#b71c1c] px-3 py-1 text-xs font-bold text-white shadow-sm"
                        aria-label={discountBadge}
                      >
                        {discountBadge}
                      </span>
                    )}

                    <div className="absolute bottom-[0.7rem] left-3 inline-flex items-center gap-[0.45rem]">
                      {qty === 0 ? (
                        <button
                          type="button"
                          className="h-8 w-8 cursor-pointer rounded-full border-0 bg-white text-[1.15rem] leading-none font-bold text-[#1d1b18]"
                          onClick={() => changeQuantity(id, 1, dish)}
                          aria-label="Lisää ostoskoriin"
                        >
                          +
                        </button>
                      ) : (
                        <>
                          <div className="inline-flex h-8 items-center gap-2 rounded-full bg-white px-[0.7rem] text-[0.9rem] font-bold text-[#1d1b18]">
                            <button
                              type="button"
                              className="cursor-pointer border-0 bg-transparent px-[0.15rem] text-base font-bold"
                              onClick={() => changeQuantity(id, 1, dish)}
                              aria-label="Lisää määrä"
                            >
                              +
                            </button>
                            <button
                              type="button"
                              className="cursor-pointer border-0 bg-transparent px-[0.15rem] text-base font-bold"
                              onClick={() => changeQuantity(id, -1, dish)}
                              aria-label="Vähennä määrä"
                            >
                              -
                            </button>
                            <span>{qty}</span>
                          </div>

                          <button
                            type="button"
                            className="inline-flex h-8 cursor-pointer items-center justify-center rounded-lg border-0 bg-white px-[0.55rem] text-[#1d1b18]"
                            onClick={() => removeItem(id)}
                            aria-label="Poista"
                          >
                            <img
                              src="/trash.svg"
                              alt=""
                              aria-hidden="true"
                              className="h-4 w-4 object-contain"
                            />
                          </button>
                        </>
                      )}
                    </div>

                    {codes.length > 0 && (
                      <div className="absolute right-3 bottom-[0.7rem] flex gap-[0.35rem]">
                        {codes.map((rawCode) => {
                          const code = String(rawCode).toLowerCase();
                          if (!['l', 'g', 'v'].includes(code)) return null;

                          return (
                            <span
                              key={code}
                              className={`inline-flex h-[1.55rem] w-[1.55rem] items-center justify-center rounded-full text-[0.75rem] font-bold text-white uppercase ${
                                code === 'l'
                                  ? 'bg-[#2e86de]'
                                  : code === 'g'
                                    ? 'bg-[#e67e22]'
                                    : 'bg-[#58b368]'
                              }`}
                            >
                              {code.toUpperCase()}
                            </span>
                          );
                        })}
                      </div>
                    )}
                  </div>

                  <div className="mt-[0.65rem] mb-1 flex items-baseline justify-between gap-2">
                    <h3 className="text-base font-bold">{title}</h3>
                    {effectivePrice != null && (
                      <div className="flex shrink-0 items-baseline gap-2">
                        {isDiscounted && originalPrice != null && (
                          <span className="text-xs text-[#777068] line-through">
                            {Number(originalPrice).toFixed(2)} €
                          </span>
                        )}
                        <span
                          className={`text-sm font-bold ${
                            isDiscounted ? 'text-[#b71c1c]' : ''
                          }`}
                        >
                          {Number(effectivePrice).toFixed(2)} €
                        </span>
                      </div>
                    )}
                  </div>
                  {desc && (
                    <p className="m-0 text-[0.85rem] leading-[1.4] text-[#5c564e]">
                      {desc}
                    </p>
                  )}
                </article>
              );
            })}
          </div>
        </div>
      ))}
    </section>
  );
}
