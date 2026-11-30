import React from 'react';
//import {useNavigate} from 'react-router';

const Footer = () => {
  //const navigate = useNavigate();

  return (
    <>
      <footer>
        <div className="footerContainer bg-[#f4901a] *:text-white pt-5">
          <div className="footer">
            <div className="flex justify-around">
              <div className="footer-heading footer-1 flex flex-col">
                <h2 className="font-bold">Tietoa meistä</h2>
                <a href="#">Ravintolat</a>
                <a href="#">Tietoa tästä ravintolasta</a>
              </div>

              <div className="footer-heading footer-2">
                <h2 className="font-bold">Tuotteet</h2>
                <a href="#">Menu</a>
              </div>

              <div className="footer-heading footer-3 flex flex-col">
                <h2 className="font-bold">Seuraa meitä</h2>
                <a href="#">Tiktok</a>
                <a href="#">Facebook</a>
                <a href="#">Instagram</a>
                <a href="#">Youtube</a>
              </div>
            </div>

            <div>
              <p className="p-2.5 text-center">
                © 2026 Ravintola Kevätkääryleet. Kaikki oikeudet pidätetään.
              </p>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
};

export default Footer;
