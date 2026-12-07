import {useState} from 'react';
import {useForm} from '../hooks/formHooks.js';
import {useValidate} from '../hooks/validation.js';
import {useUserContext} from '../hooks/contextHooks.js';
import {useAuth} from '../hooks/apiHooks.js';

/**
 * Displays the registration form and handles new user registration.
 * Validates the form data and checks username availability before registering.
 *
 * @returns {JSX.Element} The registration form component.
 */
const Register = () => {
  const {handleRegister} = useUserContext();

  const {postUsernameCheck} = useAuth();

  const [errors, setErrors] = useState();

  const [message, setMessage] = useState();

  const initValues = {
    registerUsername: '',
    registerEmail: '',
    registerPassword: '',
  };

  const {validateRegister} = useValidate();

  /**
   * Validates the registration form data, checks username availability,
   * and registers a new user.
   *
   * @param {Object} formData - The registration form data.
   * @param {string} formData.registerUsername - The entered username.
   * @param {string} formData.registerEmail - The entered email address.
   * @param {string} formData.registerPassword - The entered password.
   */
  const doRegister = async (formData) => {
    const errorResponse = validateRegister(formData);

    if (Object.keys(errorResponse).length > 0) {
      setErrors(errorResponse);
      return;
    }

    try {
      const username = formData.registerUsername;

      const usernameAvailable = await postUsernameCheck(username);

      if (!usernameAvailable) {
        console.log('Username is not available.');
        setMessage('Username is not available');
        return;
      }

      const userData = await handleRegister({
        username: formData.registerUsername,
        email: formData.registerEmail,
        password: formData.registerPassword,
      });

      setMessage(userData.message);

      console.log('Register user data', userData);
    } catch (error) {
      console.log('Error: ', error);
    }
  };

  const {handleInputChange, handleSubmit} = useForm(doRegister, initValues);

  return (
    <>
      <form onSubmit={handleSubmit} className="flex flex-col w-full">
        <p className="text-center">{message}</p>

        <label htmlFor="registerUsername" className="font-bold p-1.5">
          Käyttäjänimi
        </label>

        <input
          type="text"
          name="registerUsername"
          id="registerUsername"
          onChange={handleInputChange}
          required
          className="bg-[#9c9284] rounded-2xl p-1.5"
        />

        {errors?.registerUsername && (
          <>
            <p className="text-red-600">{errors.registerUsername}</p>
          </>
        )}

        <label htmlFor="registerEmail" className="font-bold p-1.5">
          Sähköposti
        </label>

        <input
          type="email"
          name="registerEmail"
          id="registerEmail"
          onChange={handleInputChange}
          required
          className="bg-[#9c9284] rounded-2xl p-1.5"
        />

        {errors?.registerEmail && (
          <>
            <p className="text-red-600">{errors.registerEmail}</p>
          </>
        )}

        <label htmlFor="registerPassword" className="font-bold p-1.5">
          Salasana
        </label>

        <input
          type="password"
          name="registerPassword"
          id="registerPassword"
          onChange={handleInputChange}
          required
          className="bg-[#9c9284] rounded-2xl p-1.5"
        />

        {errors?.registerPassword && (
          <>
            <p className="text-red-600">{errors.registerPassword}</p>
          </>
        )}

        <a href="#" className="font-bold underline mb-5 mt-2.5">
          Unohditko salasanasi?
        </a>

        <button
          type="submit"
          className="font-bold text-white bg-[#f4901a] hover:bg-[#d9790d] transition-colors duration-300 rounded-4xl p-2.5 m-2.5 cursor-pointer"
        >
          Rekisteröidy
        </button>
      </form>
    </>
  );
};

export default Register;
