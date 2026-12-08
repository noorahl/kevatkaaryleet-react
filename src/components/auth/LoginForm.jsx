import {useState} from 'react';
import {useForm} from '../../hooks/formHooks.js';
import {useUserContext} from '../../hooks/contextHooks.js';
import {useValidate} from '../../hooks/validation.js';

/**
 * Displays the login form and handles user authentication.
 * Validates the input fields before attempting to log in.
 *
 * @returns {JSX.Element} The login form component.
 */
const Login = () => {
  const [errors, setErrors] = useState();

  const initValues = {
    loginUsername: '',
    loginPassword: '',
  };

  const {handleLogin} = useUserContext();

  const {validateLogin} = useValidate();

  /**
   * Validates the login form data and attempts to log in the user.
   * Updates the error state if validation fails.
   *
   * @param {Object} formData - The login form data.
   * @param {string} formData.loginUsername - The entered username.
   * @param {string} formData.loginPassword - The entered password.
   */
  const doLogin = async (formData) => {
    const errorResponse = validateLogin(formData);

    if (Object.keys(errorResponse).length > 0) {
      setErrors(errorResponse);
      return;
    }

    try {
      await handleLogin({
        username: formData.loginUsername,
        password: formData.loginPassword,
      });
    } catch (error) {
      console.log('Error: ', error);
    }
  };

  const {handleInputChange, handleSubmit} = useForm(doLogin, initValues);

  return (
    <>
      <form onSubmit={handleSubmit} className="flex flex-col w-full">
        <label htmlFor="loginUsername" className="font-bold p-1.5">
          Käyttäjänimi
        </label>

        <input
          type="text"
          name="loginUsername"
          id="loginUsername"
          onChange={handleInputChange}
          required
          className="bg-[#9c9284] rounded-2xl p-1.5"
        />

        {errors?.loginUsername && (
          <>
            <p className="text-red-600">{errors.loginUsername}</p>
          </>
        )}

        <label htmlFor="loginPassword" className="font-bold p-1.5">
          Salasana
        </label>

        <input
          type="password"
          name="loginPassword"
          id="loginPassword"
          onChange={handleInputChange}
          required
          className="bg-[#9c9284] rounded-2xl p-1.5"
        />

        {errors?.loginPassword && (
          <>
            <p className="text-red-600">{errors.loginPassword}</p>
          </>
        )}

        <a href="#" className="font-bold underline mb-5 mt-2.5">
          Unohditko salasanasi?
        </a>

        <button
          type="submit"
          className="font-bold text-white bg-[#f4901a] hover:bg-[#d9790d] transition-colors duration-300 rounded-4xl p-2.5 m-2.5 cursor-pointer"
        >
          Kirjaudu
        </button>
      </form>
    </>
  );
};

export default Login;
