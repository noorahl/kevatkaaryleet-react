import {useEffect, useState} from 'react';
import {useRestaurant} from '../../hooks/apiHooks';

/**
 * Component for viewing and updating restaurant contact information.
 *
 * @component
 * @returns Restaurant contact information form.
 */

const UpdateContactInfo = () => {
  const {restaurantArray, putRestaurant} = useRestaurant();

  const [inputs, setInputs] = useState({
    name: '',
    info_text_fi: '',
    info_text_eng: '',
    phone_number: '',
    address: '',
    email: '',
    opening_hours: '',
  });

  const handleInputChange = (evt) => {
    setInputs({
      ...inputs,
      [evt.target.name]: evt.target.value,
    });
  };

  const handleSubmit = async (evt) => {
    evt.preventDefault();

    try {
      await putRestaurant(restaurantArray[0].restaurant_id, inputs);

      alert('Yhteystiedot päivitetty');
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    if (restaurantArray.length > 0) {
      setInputs({
        name: restaurantArray[0].name || '',
        info_text_fi: restaurantArray[0].info_text_fi || '',
        info_text_eng: restaurantArray[0].info_text_eng || '',
        phone_number: restaurantArray[0].phone_number || '',
        address: restaurantArray[0].address || '',
        email: restaurantArray[0].email || '',
        opening_hours: restaurantArray[0].opening_hours || '',
      });
    }
  }, [restaurantArray]);

  return (
    <div>
      <form className="mt-7" onSubmit={handleSubmit}>
        <label className="font-bold  text-xl" htmlFor="name">
          Nimi
        </label>

        <input
          className="w-full p-2 rounded-4xl bg-[#e7e6de] border border-gray-400 mt-1 mb-5 "
          name="name"
          type="text"
          id="name"
          required
          value={inputs.name}
          onChange={handleInputChange}
        />
        <label className="font-bold  text-xl" htmlFor="info_text_fi">
          Info teksti suomeksi
        </label>

        <textarea
          className="w-full p-2 rounded-4xl bg-[#e7e6de] border border-gray-400 h-40 mt-1 mb-5 "
          name="info_text_fi"
          type="text"
          id="info_text_fi"
          required
          value={inputs.info_text_fi}
          onChange={handleInputChange}
        />

        <label className="font-bold  text-xl" htmlFor="info_text_eng">
          Info teksti englanniksi
        </label>

        <textarea
          className="w-full p-2 rounded-4xl bg-[#e7e6de] border border-gray-400 h-40 mt-1 mb-5 "
          name="info_text_eng"
          type="text"
          id="info_text_eng"
          required
          value={inputs.info_text_eng}
          onChange={handleInputChange}
        />
        <label className="font-bold  text-xl" htmlFor="phone_number">
          Puhelinnumero
        </label>

        <input
          className="w-full p-2 rounded-4xl bg-[#e7e6de] border border-gray-400 mt-1 mb-5"
          name="phone_number"
          type="tel"
          id="phone_number"
          required
          value={inputs.phone_number}
          onChange={handleInputChange}
        />

        <label className="font-bold  text-xl" htmlFor="address">
          Osoite
        </label>

        <input
          className="w-full p-2 rounded-4xl bg-[#e7e6de] border border-gray-400 mt-1 mb-5"
          name="address"
          type="text"
          id="address"
          required
          value={inputs.address}
          onChange={handleInputChange}
        />

        <label className="font-bold  text-xl" htmlFor="email">
          Sähköposti
        </label>

        <input
          className="w-full p-2 rounded-4xl bg-[#e7e6de] border border-gray-400 mt-1 mb-5"
          name="email"
          type="email"
          id="email"
          required
          value={inputs.email}
          onChange={handleInputChange}
        />

        <label className="font-bold  text-xl" htmlFor="opening_hours">
          Aukioloajat
        </label>

        <input
          className="w-full p-2 rounded-4xl bg-[#e7e6de] border border-gray-400 mt-1 mb-5"
          name="opening_hours"
          type="text"
          id="opening_hours"
          required
          value={inputs.opening_hours}
          onChange={handleInputChange}
        />

        <button
          className="bg-[#f4901a] pr-10 pl-10 pb-3 pt-3 text-xl rounded-4xl font-bold text-[#ffffff] mx-auto block mt-10"
          type="submit"
        >
          Julkaise
        </button>
      </form>
    </div>
  );
};

export default UpdateContactInfo;
