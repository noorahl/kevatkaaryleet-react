import {useUserContext} from '../../hooks/contextHooks';

/**
 * Displays the logged-in user's information.
 * Shows a loading message while user data is being fetched.
 *
 * @returns {JSX.Element} The user information component.
 */
const UserDataView = () => {
  const {user} = useUserContext();

  if (!user) {
    return (
      <p className="font-bold text-center">Ladataan käyttäjän tietoja...</p>
    );
  }

  const finnishLabels = {
    phone_number: 'Puhelinnumero',
    email: 'Sähköposti',
    name: 'Etunimi',
    lastname: 'Sukunimi',
    username: 'Käyttäjänimi',
    role: 'Rooli',
    city: 'Kaupunki',
    postal_code: 'Posti osoite',
    address: 'Osoite',
  };

  return (
    <div className="bg-[#e7e6de] rounded-4xl p-5">
      <div className="text-2xl text-center font-bold">Omat tiedot</div>

      {Object.entries(user)
        .filter(([key, value]) => key !== 'user_id' && value !== null)
        .map(([key, value]) => (
          <div key={key}>
            <h2 className="text-xl font-bold">{finnishLabels[key] || key}</h2>
            <p className="pb-2.5">{value}</p>
          </div>
        ))}
    </div>
  );
};

export default UserDataView;
