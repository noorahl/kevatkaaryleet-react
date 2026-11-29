import React from 'react';

const Register = () => {
  return (
    <>
      <form onSubmit={() => {}}>
        <label htmlFor="registerUsername"></label>

        <input type="text" name="registerUsername" onChange={() => {}} />

        <label htmlFor="registerEmail"></label>

        <input type="email" name="registerEmail" onChange={() => {}} />

        <label htmlFor="registerPassword"></label>

        <input
          type="password"
          name="registerPassword"
          id="registerPassword"
          onChange={() => {}}
        />

        <button type="submit">Rekisteröidy</button>
      </form>
    </>
  );
};

export default Register;
