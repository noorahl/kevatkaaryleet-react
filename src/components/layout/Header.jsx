import {useNavigate, Link, useLocation} from 'react-router';
import {useState} from 'react';
import {useUserContext} from '../../hooks/contextHooks.js';
import {useUserRoleContext} from '../../hooks/contextHooks.js';
import {useRestaurant} from '../../contexts/restaurantContext.jsx';
import {useCart} from '../../contexts/cartContext.jsx';
import AdminHeader from '../admin/adminHeader.jsx';

const CART_ICON_SRC = '/shopping-cart.svg';
const USER_ICON_SRC = '/user.svg';
const NAV_LINK_CLASS =
  "relative inline-block after:absolute after:bottom-[-0.3rem] after:left-0 after:h-0.5 after:w-full after:origin-left after:scale-x-0 after:bg-current after:content-[''] after:transition-transform after:duration-200 hover:after:scale-x-100 focus-visible:after:scale-x-100 motion-reduce:after:transition-none";

/**
 * Displays the number of items in the shopping cart.
 *
 * @param {Object} props - Component props.
 * @param {number} props.count - Number of items in the cart.
 * @returns {JSX.Element|null} The cart badge or null if the cart is empty.
 */
function CartBadge({count}) {
  if (!count || count <= 0) return null;

  return (
    <span
      aria-label={`${count} tuotetta ostoskorissa`}
      className="ml-1.5 inline-flex h-5 min-w-[1.25rem] items-center justify-center rounded-full bg-white px-1.5 text-xs leading-none font-bold text-[#b86d14]"
    >
      {count}
    </span>
  );
}

/**
 * Displays the website header with navigation, restaurant selection,
 * user authentication links, and shopping cart.
 *
 * @returns {JSX.Element} The header component.
 */
const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [language, setLanguage] = useState('fi');
  const navigation = useNavigate();
  const {handleLogout, user} = useUserContext();
  const {userRole} = useUserRoleContext();
  const {restaurants, selectedRestaurantId, setSelectedRestaurantId} =
    useRestaurant();
  const {totalItems} = useCart();

  const token = localStorage.getItem('token');

  /**
   * Updates the selected restaurant and closes the mobile menu.
   *
   * @param {React.ChangeEvent<HTMLSelectElement>} e - Select change event.
   */

  function handleRestaurantChange(e) {
    setSelectedRestaurantId(Number(e.target.value));
    setIsOpen(false);
  }

  const name = user?.username;
  const location = useLocation();

  if (location.pathname.startsWith('/admin')) {
    return <AdminHeader />;
  }

  return (
    <>
      <header>
        <div className="grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-start gap-3 bg-[#f4901a] px-4 py-3 font-bold *:text-white max-[1023px]:flex max-[1023px]:flex-col max-[1023px]:gap-2 max-[1023px]:px-3">
          <div className="header-left flex min-w-0 flex-wrap items-center justify-self-start max-[1023px]:order-2 max-[1023px]:w-full max-[1023px]:justify-center">
            <div className="relative m-1.5 max-[1023px]:hidden">
              <select
                name="languages"
                id="desktop-language"
                aria-label="Kieli"
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
                className="custom-select max-w-20 cursor-pointer rounded-4xl bg-[#b86d14] py-1.5 pl-3 hover:bg-[#96580f]"
              >
                <option value="fi">fi</option>
                <option value="eng">eng</option>
              </select>
            </div>

            <div className="relative m-1.5 min-w-0">
              <select
                name="restaurant"
                id="restaurant"
                aria-label="Valitse ravintola"
                value={selectedRestaurantId}
                onChange={handleRestaurantChange}
                className="custom-select max-w-[min(16rem,60vw)] cursor-pointer truncate rounded-4xl bg-[#b86d14] py-1.5 pl-3 hover:bg-[#96580f]"
              >
                {restaurants.map((r) => (
                  <option key={r.restaurant_id} value={r.restaurant_id}>
                    {r.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="header-center flex min-w-0 flex-col items-center justify-self-center max-[1023px]:order-1 max-[1023px]:w-full">
            <div className="center-top my-1">
              <h1>
                <img
                  src="/kevatkaaryle-logo.svg"
                  alt="Kevätkääryle"
                  width="943"
                  height="144"
                  fetchPriority="high"
                  loading="eager"
                  decoding="async"
                  className="h-auto w-[min(32rem,40vw)] max-[1023px]:w-[min(32rem,85vw)]"
                />
              </h1>
            </div>
            <nav>
              <div className="center-bottom m-2 hidden justify-center gap-[clamp(0.75rem,1.5vw,2rem)] text-[clamp(1rem,1.6vw,1.5rem)] min-[1024px]:flex">
                <Link to="/" className={NAV_LINK_CLASS}>
                  Koti
                </Link>
                <Link to="/menu" className={NAV_LINK_CLASS}>
                  Menu
                </Link>
                <Link to="/order-status" className={NAV_LINK_CLASS}>
                  Seuraa tilausta
                </Link>
                <Link to="/contactInformation" className={NAV_LINK_CLASS}>
                  Yhteystiedot
                </Link>
              </div>

              <div className="flex flex-col items-center min-[1024px]:hidden">
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setIsOpen(!isOpen)}
                    aria-expanded={isOpen}
                    aria-label={isOpen ? 'Sulje valikko' : 'Avaa valikko'}
                    className="cursor-pointer rounded-xl bg-[#b86d14] px-4 py-1 text-xl"
                  >
                    {isOpen ? '✕' : '☰'}
                  </button>
                  <button
                    type="button"
                    onClick={() => navigation('/cart')}
                    aria-label="Ostoskori"
                    className="inline-flex cursor-pointer items-center rounded-xl bg-[#b86d14] p-2"
                  >
                    <img
                      src={CART_ICON_SRC}
                      alt=""
                      aria-hidden="true"
                      className="h-5 w-5 brightness-0 invert"
                    />
                    <CartBadge count={totalItems} />
                  </button>
                </div>

                {isOpen && (
                  <div className="mt-2 flex w-full flex-col items-center gap-3 pb-2 text-center text-lg font-bold sm:text-xl">
                    <Link
                      to="/"
                      onClick={() => setIsOpen(false)}
                      className={NAV_LINK_CLASS}
                    >
                      Koti
                    </Link>

                    <Link
                      to="/menu"
                      onClick={() => setIsOpen(false)}
                      className={NAV_LINK_CLASS}
                    >
                      Menu
                    </Link>

                    <Link
                      to="/order-status"
                      onClick={() => setIsOpen(false)}
                      className={NAV_LINK_CLASS}
                    >
                      Seuraa tilausta
                    </Link>

                    <Link
                      to="/contactInformation"
                      onClick={() => setIsOpen(false)}
                      className={NAV_LINK_CLASS}
                    >
                      Yhteystiedot
                    </Link>

                    {token && name && (
                      <Link
                        to={userRole === 'admin' ? '/admin/settings' : '/user'}
                        onClick={() => setIsOpen(false)}
                        className="inline-flex items-center gap-1.5"
                      >
                        <img
                          src={USER_ICON_SRC}
                          alt=""
                          aria-hidden="true"
                          className="h-5 w-5 brightness-0 invert"
                        />
                        <span>{name}</span>
                      </Link>
                    )}

                    {!token && (
                      <Link to="/login" onClick={() => setIsOpen(false)}>
                        Kirjaudu sisään
                      </Link>
                    )}

                    {token && userRole === 'user' && (
                      <Link
                        to="/"
                        onClick={() => {
                          setIsOpen(false);
                          handleLogout();
                        }}
                      >
                        Kirjaudu ulos
                      </Link>
                    )}

                    {token && userRole === 'admin' && (
                      <Link
                        to="/admin/logout"
                        onClick={() => {
                          setIsOpen(false);
                          handleLogout();
                        }}
                      >
                        Kirjaudu ulos
                      </Link>
                    )}

                    <div className="flex items-center gap-2 text-base">
                      <label htmlFor="mobile-language">Kieli:</label>
                      <select
                        name="languages"
                        id="mobile-language"
                        value={language}
                        onChange={(e) => setLanguage(e.target.value)}
                        className="custom-select cursor-pointer rounded-4xl bg-[#b86d14] py-1.5 pl-3"
                      >
                        <option value="fi">fi</option>
                        <option value="eng">eng</option>
                      </select>
                    </div>
                  </div>
                )}
              </div>
            </nav>
          </div>

          <div className="header-right flex flex-wrap items-center justify-end gap-2 max-[1023px]:hidden">
            {token && name && (
              <Link
                to={userRole === 'admin' ? '/admin/settings' : '/user'}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-4xl bg-[#b86d14] px-2.5 py-1.5 transition-colors duration-300 hover:bg-[#96580f]"
              >
                <img
                  src={USER_ICON_SRC}
                  alt=""
                  aria-hidden="true"
                  className="h-4 w-4 brightness-0 invert"
                />
                <span>{name}</span>
              </Link>
            )}

            {!token && (
              <Link
                to="/login"
                className="cursor-pointer rounded-4xl bg-[#b86d14] px-2.5 py-1.5 transition-colors duration-300 hover:bg-[#96580f]"
              >
                Kirjaudu sisään
              </Link>
            )}

            {token && userRole === 'user' && (
              <Link
                to="/"
                onClick={handleLogout}
                className="cursor-pointer rounded-4xl bg-[#b86d14] px-2.5 py-1.5 hover:bg-[#96580f]"
              >
                Kirjaudu ulos
              </Link>
            )}

            {token && userRole === 'admin' && (
              <Link
                to="/admin/login"
                onClick={handleLogout}
                className="cursor-pointer rounded-4xl bg-[#b86d14] px-2.5 py-1.5"
              >
                Kirjaudu ulos
              </Link>
            )}

            <button
              type="button"
              onClick={() => navigation('/cart')}
              aria-label="Ostoskori"
              className="inline-flex cursor-pointer items-center rounded-4xl bg-[#b86d14] p-2 transition-colors duration-300 hover:bg-[#96580f]"
            >
              <img
                src={CART_ICON_SRC}
                alt=""
                aria-hidden="true"
                className="h-5 w-5 brightness-0 invert"
              />
              <CartBadge count={totalItems} />
            </button>
          </div>
        </div>
      </header>
    </>
  );
};

export default Header;
