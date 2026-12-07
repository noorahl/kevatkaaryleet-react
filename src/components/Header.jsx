import {useNavigate, Link} from 'react-router';
import {useState} from 'react';
import {useUserContext} from '../hooks/contextHooks.js';
import {useUserRoleContext} from '../hooks/contextHooks.js';
import {useRestaurant} from '../contexts/restaurantContext';
import {useCart} from '../contexts/cartContext';

const CART_ICON_SRC = '/shopping-cart.svg';
const USER_ICON_SRC = '/user.svg';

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

  return (
    <>
      <header>
        <div className="bg-[#f4901a] grid grid-cols-[1fr_auto_1fr] items-start max-[750px]:flex max-[750px]:flex-col max-[750px]:items-center *:text-white font-bold">
          <div className="header-left flex flex-wrap items-center justify-self-start max-[750px]:justify-center">
            <div className="relative m-2.5">
              <select
                name="languages"
                id="languages"
                defaultValue="fi"
                className="custom-select rounded-4xl bg-[#b86d14] py-1.5 pl-3 cursor-pointer"
              >
                <option value="fi">fi</option>
                <option value="eng">eng</option>
              </select>
            </div>

            <div className="relative m-2.5">
              <select
                name="restaurant"
                id="restaurant"
                aria-label="Valitse ravintola"
                value={selectedRestaurantId}
                onChange={handleRestaurantChange}
                className="custom-select rounded-4xl bg-[#b86d14] py-1.5 pl-3 cursor-pointer"
              >
                {restaurants.map((r) => (
                  <option key={r.restaurant_id} value={r.restaurant_id}>
                    {r.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="header-center flex flex-col items-center justify-self-center">
            <div className="center-top m-2.5">
              <h1>
                <img
                  src="/kevatkaaryle-logo.svg"
                  alt="Kevätkääryle"
                  className="h-auto w-[32rem] max-w-[90vw]"
                />
              </h1>
            </div>
            <nav>
              <div className="hidden center-bottom m-2.5 text-2xl min-[751px]:flex justify-center gap-8">
                <Link to="/">Koti</Link>
                <Link to="/menu">Menu</Link>
                <Link to="/order-status">Seuraa tilausta</Link>
                <Link to="/contactInformation">Yhteystiedot</Link>
              </div>

              <div className="min-[751px]:hidden flex flex-col items-center">
                <button
                  onClick={() => setIsOpen(!isOpen)}
                  className="bg-[#b86d14] rounded-xl mb-2.5 px-4 py-1 cursor-pointer"
                >
                  {isOpen ? '✕' : '☰'}
                </button>

                {isOpen && (
                  <div className="flex flex-col items-center gap-4 mt-4 font-bold text-2xl">
                    <Link to="/" onClick={() => setIsOpen(false)}>
                      Koti
                    </Link>

                    <Link to="/menu" onClick={() => setIsOpen(false)}>
                      Menu
                    </Link>

                    <Link to="/order-status" onClick={() => setIsOpen(false)}>
                      Seuraa tilausta
                    </Link>

                    <Link
                      to="/contactInformation"
                      onClick={() => setIsOpen(false)}
                    >
                      Yhteystiedot
                    </Link>

                    {token && name && (
                      <Link
                        to="/user"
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

                    <Link
                      to="/cart"
                      onClick={() => setIsOpen(false)}
                      className="mb-2.5 inline-flex items-center gap-1.5"
                    >
                      <img
                        src={CART_ICON_SRC}
                        alt=""
                        aria-hidden="true"
                        className="h-5 w-5 brightness-0 invert"
                      />
                      <span>Ostoskori</span>
                      <CartBadge count={totalItems} />
                    </Link>
                  </div>
                )}
              </div>
            </nav>
          </div>

          <div className="header-right flex flex-col items-end justify-between">
            {token && name && (
              <Link
                to="/user"
                className="inline-flex items-center gap-1.5 p-1.5 pl-2.5 pr-2.5 m-2.5 rounded-4xl bg-[#b86d14] hover:bg-[#96580f] transition-colors duration-300 cursor-pointer max-[600px]:hidden"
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
                className="p-1.5 pl-2.5 pr-2.5 m-2.5 rounded-4xl bg-[#b86d14] hover:bg-[#96580f] transition-colors duration-300 cursor-pointer max-[600px]:hidden"
              >
                Kirjaudu sisään
              </Link>
            )}

            {token && userRole === 'user' && (
              <Link
                to="/"
                onClick={handleLogout}
                className="p-1.5 pl-2.5 pr-2.5 m-2.5 rounded-4xl bg-[#b86d14] cursor-pointer max-[600px]:hidden"
              >
                Kirjaudu ulos
              </Link>
            )}

            {token && userRole === 'admin' && (
              <Link
                to="/admin/login"
                onClick={handleLogout}
                className="p-1.5 pl-2.5 pr-2.5 m-2.5 rounded-4xl bg-[#b86d14] cursor-pointer max-[600px]:hidden"
              >
                Kirjaudu ulos
              </Link>
            )}

            <button
              type="button"
              onClick={() => navigation('/cart')}
              aria-label="Ostoskori"
              className="inline-flex items-center p-2 m-2.5 rounded-4xl bg-[#b86d14] hover:bg-[#96580f] transition-colors duration-300 cursor-pointer max-[600px]:hidden"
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
