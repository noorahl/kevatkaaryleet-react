import {useUserContext} from '../../hooks/contextHooks';
import {useState} from 'react';
import {Link, useLocation} from 'react-router';
import UserEditForm from './UserEditForm';
import ShowLiked from './ShowLiked';
import UserDataView from './UserDataView';

/**
 * Displays the user account page with navigation to personal information,
 * editing user details, liked foods, and logout functionality.
 *
 * @returns {JSX.Element} The user account view component.
 */
const UserView = () => {
  const {user, handleLogout} = useUserContext();
  const {state} = useLocation();
  const openEditForm = state?.openEditForm === true;
  const [showForm, setShowForm] = useState(openEditForm);
  const [showLiked, setShowLiked] = useState(false);
  const [showUserData, setShowUserData] = useState(!openEditForm);

  return (
    <>
      <div className="flex p-5 max-[600px]:block">
        <div className="w-1/6 max-[1000px]:w-1/4 max-[800px]:w-1/3 max-[600px]:w-full max-[600px]:pb-5 max-[600px]:text-center *:text-white">
          <div className="bg-[#f4901a] rounded-2xl p-2.5">
            <div className="pb-2 border-b border-solid">
              <h1 className="font-bold">Käyttäjätili</h1>
              <h2>{user?.username}</h2>
              <h2>{user?.email}</h2>
            </div>

            <div className="flex flex-col">
              <button
                onClick={() => {
                  (setShowUserData(!showUserData),
                    setShowForm(false),
                    setShowLiked(false));
                }}
                className="pt-1.5"
              >
                Omat tiedot
              </button>
              <button
                onClick={() => {
                  (setShowForm(!showForm),
                    setShowLiked(false),
                    setShowUserData(false));
                }}
              >
                Muokkaa tietoja
              </button>
              <button
                onClick={() => {
                  (setShowLiked(!showLiked),
                    setShowForm(false),
                    setShowUserData(false));
                }}
              >
                Suosikkiruoat
              </button>
              <Link to="/" onClick={handleLogout} className="text-center">
                Kirjaudu ulos
              </Link>
            </div>
          </div>
        </div>

        <section className="w-1/2 mx-auto max-[600px]:w-full">
          {showUserData && <UserDataView />}
          {showForm && <UserEditForm />}
          {showLiked && <ShowLiked />}
        </section>
      </div>
    </>
  );
};

export default UserView;
