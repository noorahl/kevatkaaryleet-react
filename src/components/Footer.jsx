import React from 'react';
//import {useNavigate} from 'react-router';

const Footer = () => {
  //const navigate = useNavigate();

  return (
    <>
      <div className="footerContainer">
        <div className="footer">
          <div className="footer-heading footer-1">
            <h2>Tietoa meistä</h2>
            <a href="#">Ravintolat</a>
            <a href="#">Tietoa tästä ravintolasta</a>
          </div>

          <div className="footer-heading footer-2">
            <h2>Tuotteet</h2>
            <a href="#">Menu</a>
          </div>

          <div className="footer-heading footer-3">
            <h2>Seuraa meitä</h2>
            <a href="#">Tiktok</a>
            <a href="#">Facebook</a>
            <a href="#">Instagram</a>
            <a href="#">Youtube</a>
          </div>

          <p>© 2026 Ravintola Kevätkääryleet. Kaikki oikeudet pidätetään.</p>
        </div>
      </div>
    </>
  );
};

export default Footer;
