import {Link} from 'react-router';
import {useState} from 'react';

/**
 * Displays the website footer with navigation links and social media links.
 * Shows a responsive layout with expandable sections on mobile screens.
 *
 * @returns {JSX.Element} The footer component.
 */
const Footer = () => {
  const [openSection, setOpenSection] = useState(null);

  /**
   * Toggles the visibility of a footer section.
   *
   * @param {string} section - The section to open or close.
   */
  const toggleSection = (section) => {
    setOpenSection(openSection === section ? null : section);
  };

  return (
    <>
      <footer className="*:text-xl">
        <div className="footerContainer bg-[#f4901a] *:text-white pt-5">
          <div className="footer">
            {/** COMPUTER SCREEN FOOTER */}
            <div className="min-[601px]:block max-[600px]:hidden">
              <div className="flex justify-around">
                <div className="footer-heading footer-1 flex flex-col">
                  <h2 className="font-bold">Tietoa meistä</h2>
                  <Link to="/contact">Ravintolat</Link>
                  <Link to="/">Tietoa tästä ravintolasta</Link>
                </div>

                <div className="footer-heading footer-2">
                  <h2 className="font-bold">Tuotteet</h2>
                  <Link to="/menu">Menu</Link>
                </div>

                <div className="footer-heading footer-3 flex flex-col">
                  <h2 className="font-bold">Seuraa meitä</h2>
                  <a href="#">Tiktok</a>
                  <a href="#">Facebook</a>
                  <a href="#">Instagram</a>
                  <a href="#">Youtube</a>
                </div>
              </div>
            </div>

            {/** PHONE SCREEN FOOTER */}
            <div className="text-center min-[601px]:hidden">
              <div>
                <button
                  onClick={() => toggleSection('about')}
                  className="font-bold"
                >
                  Tietoa meistä
                  <span>{openSection === 'about' ? ' -' : ' +'}</span>
                </button>

                {openSection === 'about' && (
                  <>
                    <div className="flex flex-col">
                      <Link to="/contact">Ravintolat</Link>
                      <Link to="/">Tietoa tästä ravintolasta</Link>
                    </div>
                  </>
                )}
              </div>

              <div>
                <button
                  onClick={() => toggleSection('products')}
                  className="font-bold"
                >
                  Tuotteet
                  <span>{openSection === 'products' ? ' -' : ' +'}</span>
                </button>

                {openSection === 'products' && (
                  <>
                    <div>
                      <Link to="/menu">Menu</Link>
                    </div>
                  </>
                )}
              </div>

              <div>
                <button
                  onClick={() => toggleSection('social')}
                  className="font-bold"
                >
                  Seuraa meitä
                  <span>{openSection === 'social' ? ' -' : ' +'}</span>
                </button>

                {openSection === 'social' && (
                  <>
                    <div className="flex flex-col">
                      <a href="#">Tiktok</a>
                      <a href="#">Facebook</a>
                      <a href="#">Instagram</a>
                      <a href="#">Youtube</a>
                    </div>
                  </>
                )}
              </div>
            </div>

            <div>
              <p className="p-2.5 text-center">
                © 2026 Ravintola Kevätkääryle. Kaikki oikeudet pidätetään.
              </p>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
};

export default Footer;
