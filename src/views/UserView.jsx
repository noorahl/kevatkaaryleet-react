import {Link} from 'react-router';
import UserEditForm from '../components/UserEditForm.jsx';
import ShowLiked from '../components/ShowLiked.jsx';
import {useUserContext} from '../hooks/contextHooks.js';
import {useState} from 'react';

const UserView = () => {
  const {user, handleLogout} = useUserContext();
  const [showForm, setShowForm] = useState(false);
  const [showLiked, setShowLiked] = useState(false);

  return (
    <>
      <div className="flex p-5 max-[600px]:block">
        <div className="w-1/6 max-[1000px]:w-1/4 max-[800px]:w-1/3 max-[600px]:w-full max-[600px]:pb-5 max-[600px]:text-center *:text-white">
          <div className="bg-[#f4901a] rounded-2xl p-2.5">
            <div className="pb-2 border-b border-solid">
              <h1 className="font-bold">Käyttäjä tili</h1>
              <h2>{user?.username}</h2>
              <h2>{user?.email}</h2>
            </div>

            <div className="flex flex-col">
              <button
                onClick={() => {
                  (setShowForm(!showForm), setShowLiked(false));
                }}
                className="pt-1.5"
              >
                Muokka tietoja
              </button>
              <button
                onClick={() => {
                  (setShowLiked(!showLiked), setShowForm(false));
                }}
              >
                Tykätyt ruuat
              </button>
              <Link to="/" onClick={handleLogout} className="text-center">
                Kirjaudu ulos
              </Link>
            </div>
          </div>
        </div>

        <section className="w-1/2 mx-auto max-[600px]:w-full">
          {showForm && <UserEditForm />}
          {showLiked && <ShowLiked />}
        </section>
      </div>
    </>
  );
};

export default UserView;
