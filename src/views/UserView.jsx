import {Link} from 'react-router';
import UserEditForm from '../components/UserEditForm.jsx';
import {useUserContext} from '../hooks/contextHooks.js';
import {useState} from 'react';

const UserView = () => {
  const {user} = useUserContext();
  const [showForm, setShowForm] = useState(false);

  return (
    <>
      <div className="flex p-5">
        <div className="w-1/6 bg-[#f4901a] rounded-2xl p-2.5">
          <div className="pb-2 border-b border-solid">
            <h1 className="font-bold">Käyttäjä tili</h1>
            <h2>{user.username}</h2>
            <h2>{user.email}</h2>
          </div>

          <button onClick={() => setShowForm(!showForm)} className="pt-1.5">
            Muokka tietoja
          </button>
        </div>

        <section className="w-1/2 mx-auto">
          {showForm && <UserEditForm />}
        </section>
      </div>
    </>
  );
};

export default UserView;
