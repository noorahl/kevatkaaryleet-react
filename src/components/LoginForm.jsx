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
      <form onSubmit={handleSubmit}>
        <label htmlFor="loginUsername">Username</label>

        <input
          type="text"
          name="loginUsername"
          id="loginUsername"
          onChange={handleInputChange}
          required
        />

        <label htmlFor="loginPassword">Password</label>

        <input
          type="password"
          name="loginPassword"
          id="loginPassword"
          onChange={handleInputChange}
          required
        />

        <button type="submit">Kirjaudu</button>
      </form>
    </>
  );
};

export default Login;
