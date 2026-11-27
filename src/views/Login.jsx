import {useState} from 'react';
import LoginForm from '../components/LoginForm.jsx';
import RegisterForm from '../components/RegisterForm.jsx';

function Login() {
  const [showForm, changeShowForm] = useState('login');

  const changeForm = () => {
    showForm === 'login' ? changeShowForm('register') : changeShowForm('login');
  };

  return (
    <>
      {showForm === 'login' ? <LoginForm /> : <RegisterForm />}

      <button onClick={changeForm}>
        {showForm === 'login' ? 'Rekisteröidy' : 'Kirjaudu'}
      </button>
    </>
  );
}

export default Login;
