import {Link} from 'react-router';
import {useState} from 'react';
import {useUserContext} from '../../hooks/contextHooks.js';
import {useUserRoleContext} from '../../hooks/contextHooks.js';

const USER_ICON_SRC = '/user.svg';

/**
 * Displays the website header with language selection and log out.
 *
 * @returns {JSX.Element} The admin header component.
 */

const AdminHeader = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [language, setLanguage] = useState('fi');
  const {handleLogout, user} = useUserContext();
  const {userRole} = useUserRoleContext();

  const token = localStorage.getItem('token');

  const name = user?.username;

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
                className="custom-select max-w-20 cursor-pointer rounded-4xl bg-[#b86d14] py-1.5 pl-3"
              >
                <option value="fi">fi</option>
                <option value="eng">eng</option>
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
              <div className="flex flex-col items-center min-[1024px]:hidden">
                {isOpen && (
                  <div className="mt-2 flex w-full flex-col items-center gap-3 pb-2 text-center text-lg font-bold sm:text-xl">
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

            {token && userRole === 'admin' && (
              <Link
                to="/admin/login"
                onClick={handleLogout}
                className="cursor-pointer rounded-4xl bg-[#b86d14] px-2.5 py-1.5"
              >
                Kirjaudu ulos
              </Link>
            )}
          </div>
        </div>
      </header>
    </>
  );
};

export default AdminHeader;
