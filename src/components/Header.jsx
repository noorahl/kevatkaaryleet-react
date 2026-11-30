import {useNavigate} from 'react-router';
import {useUserContext} from '../hooks/contextHooks.js';

const Header = () => {
  const navigation = useNavigate();
  const {handleLogout, user} = useUserContext();

  const token = localStorage.getItem('token');

  return (
    <>
      <header>
        <div className="bg-[#f4901a] flex flex-row justify-between *:text-white font-bold">
          <div className="header-left">
            <select
              name="languages"
              id="languages"
              defaultValue="fi"
              className="p-1.5 m-2.5 rounded-4xl bg-[#b86d14] cursor-pointer appearance-none"
            >
              <option value="fi">fi</option>
              <option value="eng">eng</option>
            </select>
          </div>
          <div className="header-center flex flex-col items-center">
            <div className="center-top m-2.5 text-4xl">
              <h1>Kevätkääryleet</h1>
            </div>
            <div className="center-bottom m-2.5 text-2xl flex justify-center gap-8">
              <a href="#">Koti</a>
              <a href="#">Menu</a>
              <a href="#">Yhteystiedot</a>
            </div>
          </div>
          <div className="header-right flex flex-col items-end justify-between">
            <button
              className="p-1.5 pl-2.5 pr-2.5 m-2.5 rounded-4xl bg-[#b86d14] cursor-pointer"
              onClick={() => {
                navigation('/login');
              }}
            >
              👤 {token ? 'Käyttäjänimi' : 'Kirjaudu'}
            </button>
            {token && (
              <>
                <button
                  onClick={handleLogout}
                  className="p-1.5 pl-2.5 pr-2.5 m-2.5 rounded-4xl bg-[#b86d14] cursor-pointer"
                >
                  Kirjaudu ulos
                </button>
              </>
            )}
            <button className="p-1.5 m-2.5 rounded-4xl bg-[#b86d14] cursor-pointer">
              🛒
            </button>
          </div>
        </div>
      </header>
    </>
  );
};

export default Header;
