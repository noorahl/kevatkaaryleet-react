import React from 'react';

const Header = () => {
  const token = localStorage.getItem('token');

  return (
    <>
      <div className="header-left">
        <select name="languages" id="languages" defaultValue="fi">
          <option value="fi">fi</option>
          <option value="eng">eng</option>
        </select>
      </div>
      <div className="header-center">
        <div className="center-top">
          <h1>Kevätkääryleet</h1>
        </div>
        <div className="center-bottom">
          <a href="#">Koti</a>
          <a href="#">Menu</a>
          <a href="#">Yhteystiedot</a>
        </div>
      </div>
      <div className="header-right">
        <button>👤 {token ? 'Käyttäjänimi' : 'Kirjaudu'}</button>
        <button>🛒</button>
      </div>
    </>
  );
};

export default Header;
