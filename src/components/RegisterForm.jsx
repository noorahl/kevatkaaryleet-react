import {useAuth} from '../hooks/apiHooks.js';
import {useForm} from '../hooks/formHooks.js';

const Register = () => {
  const initValues = {
    registerUsername: '',
    registerEmail: '',
    registerPassword: '',
  };

  const {postRegister, postUsernameCheck} = useAuth();

  const doRegister = async (formData) => {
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
      <form onSubmit={handleSubmit} className="flex flex-col">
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
