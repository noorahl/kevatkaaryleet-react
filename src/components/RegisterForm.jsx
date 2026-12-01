import {useState} from 'react';
import {useAuth} from '../hooks/apiHooks.js';
import {useForm} from '../hooks/formHooks.js';
import {useValidate} from '../hooks/validation.js';

const Register = () => {
  const [errors, setErrors] = useState();

  const initValues = {
    registerUsername: '',
    registerEmail: '',
    registerPassword: '',
  };

  const {postRegister, postUsernameCheck} = useAuth();

  const {validateRegister} = useValidate();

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
        return;
      }

      const userData = await postRegister({
        username: formData.registerUsername,
        email: formData.registerEmail,
        password: formData.registerPassword,
      });

      console.log('Register user data', userData);
    } catch (error) {
      console.log('Error: ', error);
    }
  };

  const {handleInputChange, handleSubmit} = useForm(doRegister, initValues);

  return (
    <>
      <form onSubmit={handleSubmit} className="flex flex-col w-full">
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

        {errors?.registerEmails && (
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
          className="font-bold text-white bg-[#f4901a] rounded-4xl p-2.5 m-2.5"
        >
          Rekisteröidy
        </button>
      </form>
    </>
  );
};

export default Register;
