import {useForm} from '../hooks/formHooks';
import {useUserContext} from '../hooks/contextHooks';
import {useValidate} from '../hooks/validation';
import {useState} from 'react';

/**
 * Displays a form for editing the logged-in user's information.
 * Validates the input and submits the updated user data.
 *
 * @returns {JSX.Element} The user edit form component.
 */
const UserEditForm = () => {
  const [errors, setErrors] = useState({});
  const [message, updateMessage] = useState();

  const initValues = {
    updateUsername: '',
    updateEmail: '',
    updatePassword: '',
    updateName: '',
    updateLastname: '',
    updateAddress: '',
    updatePostalCode: '',
    updateCity: '',
    updatePhone: '',
  };

  const {validateUpdateUser} = useValidate();

  const {handleUpdateUser} = useUserContext();

  /**
   * Validates the updated user data and submits the changes.
   * Removes empty fields before sending the update request.
   * Updates the message state with the server response.
   *
   * @param {Object} formData - The form data containing the updated user information.
   */
  const doPut = async (formData) => {
    try {
      const errorResponse = validateUpdateUser(formData);

      if (Object.keys(errorResponse).length > 0) {
        setErrors(errorResponse);
        return;
      }

      setErrors({});

      const data = {
        username: formData.updateUsername,
        email: formData.updateEmail,
        password: formData.updatePassword,
        address: formData.updateAddress,
        lastname: formData.updateLastname,
        name: formData.updateName,
        postal_code: formData.updatePostalCode,
        city: formData.updateCity,
        phone_number: formData.updatePhone,
      };

      for (const key in data) {
        if (data[key] === '' || data[key] === null || data[key] === undefined) {
          delete data[key];
        }
      }

      const response = await handleUpdateUser(data);

      updateMessage(response.message);
    } catch (error) {
      console.log(error);
    }
  };

  const {handleInputChange, handleSubmit} = useForm(doPut, initValues);

  return (
    <>
      <form
        onSubmit={handleSubmit}
        className="flex flex-col bg-[#e7e6de] rounded-4xl p-5 "
      >
        <h1 className="font-bold text-2xl m-2.5 text-center">
          Muokkaa tietoja
        </h1>

        <p className="text-center">{message}</p>

        <label htmlFor="updateUsername" className="font-bold p-1.5">
          Käyttäjänimi
        </label>

        <input
          type="text"
          name="updateUsername"
          id="updateUsername"
          onChange={handleInputChange}
          className="bg-[#9c9284] rounded-2xl p-1.5"
        />

        {errors?.updateUsername && (
          <>
            <p className="text-red-600">{errors.updateUsername}</p>
          </>
        )}

        <label htmlFor="updateEmail" className="font-bold p-1.5">
          Sähköposti
        </label>
        <input
          type="email"
          name="updateEmail"
          id="updateEmail"
          onChange={handleInputChange}
          className="bg-[#9c9284] rounded-2xl p-1.5"
        />

        {errors?.updateEmail && (
          <>
            <p className="text-red-600">{errors.updateEmail}</p>
          </>
        )}

        <label htmlFor="updatePassword" className="font-bold p-1.5">
          Salasana
        </label>
        <input
          type="password"
          name="updatePassword"
          id="updatePassword"
          onChange={handleInputChange}
          className="bg-[#9c9284] rounded-2xl p-1.5"
        />

        <label htmlFor="updateName" className="font-bold p-1.5">
          Nimi
        </label>
        <input
          type="text"
          name="updateName"
          id="updateName"
          onChange={handleInputChange}
          className="bg-[#9c9284] rounded-2xl p-1.5"
        />

        <label htmlFor="updateLastname" className="font-bold p-1.5">
          Sukunimi
        </label>
        <input
          type="text"
          name="updateLastname"
          id="updateLastname"
          onChange={handleInputChange}
          className="bg-[#9c9284] rounded-2xl p-1.5"
        />

        {errors?.updateName && (
          <>
            <p className="text-red-600">{errors.updateName}</p>
          </>
        )}

        <label htmlFor="updateAddress" className="font-bold p-1.5">
          Osoite
        </label>
        <input
          type="text"
          name="updateAddress"
          id="updateAddress"
          onChange={handleInputChange}
          className="bg-[#9c9284] rounded-2xl p-1.5"
        />

        {errors?.updateAddress && (
          <>
            <p className="text-red-600">{errors.updateAddress}</p>
          </>
        )}

        <label htmlFor="updatePostalCode" className="font-bold p-1.5">
          Postinumero
        </label>
        <input
          type="text"
          name="updatePostalCode"
          id="updatePostalCode"
          autoComplete="postal-code"
          onChange={handleInputChange}
          className="bg-[#9c9284] rounded-2xl p-1.5"
        />

        <label htmlFor="updateCity" className="font-bold p-1.5">
          Kaupunki
        </label>
        <input
          type="text"
          name="updateCity"
          id="updateCity"
          autoComplete="address-level2"
          onChange={handleInputChange}
          className="bg-[#9c9284] rounded-2xl p-1.5"
        />

        <label htmlFor="updatePhone" className="font-bold p-1.5">
          Puhelinnumero
        </label>
        <input
          type="text"
          name="updatePhone"
          id="updatePhone"
          onChange={handleInputChange}
          className="bg-[#9c9284] rounded-2xl p-1.5"
        />

        {errors?.updatePhone && (
          <>
            <p className="text-red-600">{errors.updatePhone}</p>
          </>
        )}

        <button
          type="submit"
          className="font-bold text-white bg-[#f4901a] hover:bg-[#d9790d] transition-colors duration-300 rounded-4xl p-2.5 m-2.5 cursor-pointer"
        >
          Muuta tietoja
        </button>
      </form>
    </>
  );
};

export default UserEditForm;
