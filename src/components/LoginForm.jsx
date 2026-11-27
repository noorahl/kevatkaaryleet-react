import React from 'react';
import {useNavigate} from 'react-router';

const Login = () => {
  const navigation = useNavigate();
  return (
    <>
      <form onSubmit={() => {}}>
        <label htmlFor="loginUsername"></label>

        <input type="text" name="loginUsername" />

        <label htmlFor="loginPassword"></label>

        <input type="password" name="loginPassword" id="loginPassword" />

        <button type="submit">Kirjaudu</button>
        <button onClick={() => navigation('/register')}>Rekisteröidy</button>
      </form>
    </>
  );
};

export default Login;
