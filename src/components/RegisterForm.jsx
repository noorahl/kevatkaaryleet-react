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
        <label htmlFor="registerUsername" className="font-bold">
          Käyttäjänimi
        </label>

        <input
          type="text"
          name="registerUsername"
          id="registerUsername"
          onChange={handleInputChange}
          required
        />

        <label htmlFor="registerEmail" className="font-bold">
          Sähköposti
        </label>

        <input
          type="email"
          name="registerEmail"
          id="registerEmail"
          onChange={handleInputChange}
          required
        />

        <label htmlFor="registerPassword" className="font-bold">
          Salasana
        </label>

        <input
          type="password"
          name="registerPassword"
          id="registerPassword"
          onChange={handleInputChange}
          required
        />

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
