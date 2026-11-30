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
      <form onSubmit={handleSubmit}>
        <label htmlFor="registerUsername">Username</label>

        <input
          type="text"
          name="registerUsername"
          id="registerUsername"
          onChange={handleInputChange}
          required
        />

        <label htmlFor="registerEmail">Email</label>

        <input
          type="email"
          name="registerEmail"
          id="registerEmail"
          onChange={handleInputChange}
          required
        />

        <label htmlFor="registerPassword">Password</label>

        <input
          type="password"
          name="registerPassword"
          id="registerPassword"
          onChange={handleInputChange}
          required
        />

        <button type="submit">Rekisteröidy</button>
      </form>
    </>
  );
};

export default Register;
