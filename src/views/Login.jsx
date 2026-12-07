import {useState} from 'react';
import LoginForm from '../components/LoginForm.jsx';
import RegisterForm from '../components/RegisterForm.jsx';

/**
 * Displays the login and registration forms based on the user's role.
 *
 * @returns {JSX.Element} The login or registration page.
 */
function Login() {
  const userRole = location.pathname.includes('/admin') ? 'admin' : 'user';

  const [showForm, changeShowForm] = useState('login');

  const changeForm = () => {
    showForm === 'login' ? changeShowForm('register') : changeShowForm('login');
  };

  return (
    <>
      <div
        className={`${userRole === 'user' ? 'flex items-center justify-center min-h-screen' : 'w-[55%] m-auto mt-10 mb-8 max-[600px]:w-[95%]'}`}
      >
        <div
          className={`${userRole === 'user' ? 'm-10 p-7 bg-[#e7e6de] rounded-4xl max-w-[80%]' : 'm-10 p-7 bg-[#e7e6de] rounded-4xl max-[400px]:m-1.5 max-[400px]:p-2.5'}`}
        >
          {userRole === 'admin' && (
            <>
              <h1 className="font-bold text-2xl text-center mb-5">
                Hei Admin!
              </h1>
            </>
          )}
          <h1 className="font-bold text-2xl text-center mb-5">
            {showForm === 'login' ? 'Kirjaudu sisään' : 'Rekisteröidy'}
          </h1>
          <div className="flex justify-around max-[1200px]:items-center max-[1200px]:flex-col">
            <div
              className={`${userRole === 'user' ? 'flex flex-col items-center max-w-[50%] max-[1200px]:w-full max-[550px]:max-w-full' : 'w-full max-w-full'}`}
            >
              {showForm === 'login' ? <LoginForm /> : <RegisterForm />}

              {userRole === 'user' && (
                <>
                  <button
                    onClick={changeForm}
                    className="cursor-pointer hover:bg-[#96580f] transition-colors duration-300 font-bold text-white bg-[#b86d14] rounded-4xl p-1.5 pl-2.5 pr-2.5 max-[1200px]:w-[90%]"
                  >
                    {showForm === 'login' ? 'Rekisteröidy' : 'Kirjaudu'}
                  </button>
                </>
              )}
            </div>

            {userRole === 'user' && (
              <>
                <section className="bg-[#9c9284] rounded-3xl p-8 text-white max-w-[50%] max-[1200px]:mt-10 max-[1200px]:max-w-[90%]">
                  <h2 className="font-bold text-2xl text-white">Jäsenedut</h2>

                  <p>
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                    Integer ipsum ipsum, tempor non nisi ac, tristique bibendum
                    ipsum.
                  </p>

                  <div className="grid grid-cols-2 gap-4 mt-8 max-[1200px]:grid-cols-none">
                    <div className="bg-[#e7e6de] rounded-3xl h-44"></div>
                    <div className="bg-[#e7e6de] rounded-3xl h-44"></div>
                  </div>
                </section>
              </>
            )}
          </div>
        </div>
      </div>
    </>
  );
}

export default Login;
