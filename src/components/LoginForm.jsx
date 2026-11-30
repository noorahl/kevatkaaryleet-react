import {useForm} from '../hooks/formHooks.js';
import {useUserContext} from '../hooks/contextHooks.js';

const Login = () => {
  const initValues = {
    loginUsername: '',
    loginPassword: '',
  };

  const {handleLogin} = useUserContext();

  const doLogin = async (formData) => {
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
      <form onSubmit={handleSubmit} className="flex flex-col">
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

        <a href="#" className="font-bold underline mb-5 mt-2.5">
          Unohditko salasanasi?
        </a>

        <button
          type="submit"
          className="font-bold text-white bg-[#f4901a] rounded-4xl p-2.5 m-2.5"
        >
          Kirjaudu
        </button>
      </form>
    </>
  );
};

export default Login;
