import React from 'react';

const Login = () => {
  return (
    <>
      <form onSubmit={() => {}}>
        <label htmlFor="loginUsername"></label>

        <input type="text" name="loginUsername" onChange={() => {}} />

        <label htmlFor="loginPassword"></label>

        <input
          type="password"
          name="loginPassword"
          id="loginPassword"
          onChange={() => {}}
        />

        <button type="submit">Kirjaudu</button>
      </form>
    </>
  );
};

export default Login;
