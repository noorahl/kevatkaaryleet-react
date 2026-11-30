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
      <div className="m-10 p-5 bg-[#e7e6de] rounded-2xl">
        <h1 className="font-bold text-2xl text-center mb-5">
          {showForm === 'login' ? 'Kirjaudu sisään' : 'Rekisteröidy'}
        </h1>
        <div className="flex justify-around">
          <div className="flex flex-col items-center">
            {showForm === 'login' ? <LoginForm /> : <RegisterForm />}

            <button
              onClick={changeForm}
              className="font-bold text-white bg-[#b86d14] rounded-4xl p-1.5 pl-2.5 pr-2.5"
            >
              {showForm === 'login' ? 'Rekisteröidy' : 'Kirjaudu'}
            </button>
          </div>

          <section className="bg-[#9c9284] rounded-3xl p-8 text-white">
            <h2 className="font-bold text-2xl text-white">Jäsenedut</h2>

            <p>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer
              ipsum ipsum, tempor non nisi ac, tristique bibendum ipsum.
            </p>
          </section>
        </div>
      </div>
    </>
  );
}

export default Login;
