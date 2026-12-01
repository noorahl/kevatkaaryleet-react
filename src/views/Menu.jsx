import {useEffect, useMemo, useState} from 'react';

const DEFAULT_MENU_API_URL = 'http://127.0.0.1:3000/api/v1/menu/1';
const MENU_API_URL = import.meta.env.VITE_MENU_API || DEFAULT_MENU_API_URL;

function getImageBaseUrl(menuApiUrl) {
  try {
    return new URL(menuApiUrl).origin;
  } catch {
    return new URL(DEFAULT_MENU_API_URL).origin;
  }
}

const IMAGE_BASE_URL = getImageBaseUrl(MENU_API_URL);

/**
 * A menu item returned by the menu API.
 *
 * @typedef {Object} MenuFood
 * @property {number|string} [food_id] Unique identifier for the dish.
 * @property {number|string} [category_id] Identifier used to group the dish.
 * @property {string} [category_name_fi] Finnish category name.
 * @property {string} [category_name_eng] English category name.
 * @property {string} [name_fi] Finnish dish name.
 * @property {string} [name_eng] English dish name.
 * @property {string} [name] Fallback dish name.
 * @property {string} [description_fi] Finnish dish description.
 * @property {string} [description_eng] English dish description.
 * @property {string} [description] Fallback dish description.
 * @property {string} [image_url] Optional dish image URL.
 * @property {Array<string>} [restrictions] Dietary restriction codes.
 */

/**
 * A category containing dishes from the menu.
 *
 * @typedef {Object} MenuCategory
 * @property {number|string} categoryId Identifier for the category.
 * @property {string} name Category display name.
 * @property {Array<MenuFood>} dishes Dishes belonging to the category.
 */

/**
 * Groups menu items by category and supplies category display names.
 *
 * @param {Array<MenuFood>} foods Menu items to group.
 * @returns {Array<MenuCategory>} Menu categories in API result order.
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
 * Displays the menu, supports dietary filtering, favorites, and basket quantities.
 *
 * The component loads menu data from {@link API_URL} whenever the selected
 * dietary restriction changes.
 *
 * @component
 * @returns {JSX.Element} Menu view with category navigation and dish cards.
 */
export default function MenuView() {
  const [restriction, setRestriction] = useState('');
  const [foods, setFoods] = useState([]);
  const [status, setStatus] = useState('Ladataan ruokalistaa...');
  const [favorites, setFavorites] = useState(() => new Set());
  const [quantities, setQuantities] = useState(() => new Map());

  useEffect(() => {
    let ignore = false;

    async function loadMenu() {
      setStatus('Ladataan ruokalistaa...');
      setFoods([]);

      const url = new URL(MENU_API_URL);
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

        const list = Array.isArray(payload.data) ? payload.data : [];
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
  }, [restriction]);

  const categories = useMemo(() => groupByCategory(foods), [foods]);

  /**
   * Adds or removes a dish from the favorite set.
   *
   * @param {number|string} foodId Identifier of the dish.
   * @returns {void}
   */
  function toggleFavorite(foodId) {
    setFavorites((prev) => {
      const next = new Set(prev);
      if (next.has(foodId)) {
        next.delete(foodId);
      } else {
        next.add(foodId);
      }
      return next;
    });
  }

  /**
   * Updates the basket quantity for a dish.
   *
   * @param {number|string} foodId Identifier of the dish.
   * @param {number} delta Positive or negative quantity change.
   * @returns {void}
   */
  function changeQuantity(foodId, delta) {
    setQuantities((prev) => {
      const next = new Map(prev);
      const current = next.get(foodId) || 0;
      const updated = current + delta;

      if (updated <= 0) {
        next.delete(foodId);
      } else {
        next.set(foodId, updated);
      }
      return next;
    });
  }

  /**
   * Removes a dish completely from the basket quantities.
   *
   * @param {number|string} foodId Identifier of the dish.
   * @returns {void}
   */
  function removeQuantity(foodId) {
    setQuantities((prev) => {
      const next = new Map(prev);
      next.delete(foodId);
      return next;
    });
  }

  return (
    <section
      className="mx-auto my-6 box-content max-w-[1120px] rounded-[18px] bg-[#ece8e1] px-8 pt-6 pb-10 font-sans text-[#1d1b18]"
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
            className="text-[1.15rem] font-bold text-[#1d1b18] underline underline-offset-[5px]"
          >
            {cat.name}
          </a>
        ))}
      </nav>

      <div className="mb-5 flex items-center justify-end gap-2 text-[0.9rem]">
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

      {status && <p className="menu-status">{status}</p>}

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
              const qty = quantities.get(id) || 0;
              const isFav = favorites.has(id);
              const title =
                dish.name_fi || dish.name_eng || dish.name || 'Ruoka';
              const desc =
                dish.description_fi || dish.description_eng || dish.description;
              const codes = Array.isArray(dish.restrictions)
                ? dish.restrictions
                : [];

              return (
                <article key={id ?? title}>
                  <div className="relative h-[180px] w-full overflow-hidden rounded-lg bg-[#9e9384]">
                    {dish.image_url && (
                      <img
                        src={
                          dish.image_url.startsWith('http')
                            ? dish.image_url
                            : `${IMAGE_BASE_URL}${dish.image_url}`
                        }
                        alt={title}
                        className="block h-full w-full object-cover"
                      />
                    )}

                    <button
                      type="button"
                      className={`absolute top-[0.7rem] left-3 cursor-pointer border-0 bg-transparent p-0 text-[1.35rem] leading-none text-white ${
                        isFav ? 'text-[#f39c12]' : ''
                      }`}
                      onClick={() => toggleFavorite(id)}
                      aria-label="Suosikki"
                    >
                      ★
                    </button>

                    <div className="absolute bottom-[0.7rem] left-3 inline-flex items-center gap-[0.45rem]">
                      {qty === 0 ? (
                        <button
                          type="button"
                          className="h-8 w-8 cursor-pointer rounded-full border-0 bg-white text-[1.15rem] leading-none font-bold text-[#1d1b18]"
                          onClick={() => changeQuantity(id, 1)}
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
                              onClick={() => changeQuantity(id, 1)}
                              aria-label="Lisää määrä"
                            >
                              +
                            </button>
                            <button
                              type="button"
                              className="cursor-pointer border-0 bg-transparent px-[0.15rem] text-base font-bold"
                              onClick={() => changeQuantity(id, -1)}
                              aria-label="Vähennä määrä"
                            >
                              -
                            </button>
                            <span>{qty}</span>
                          </div>

                          <button
                            type="button"
                            className="h-8 cursor-pointer rounded-lg border-0 bg-white px-[0.55rem] text-[#1d1b18]"
                            onClick={() => removeQuantity(id)}
                            aria-label="Poista"
                          >
                            🗑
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

                  <h3 className="mt-[0.65rem] mb-1 text-base font-bold">
                    {title}
                  </h3>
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
