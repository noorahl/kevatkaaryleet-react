import {Link} from 'react-router';
import {useState} from 'react';

/**
 * Displays the website footer with navigation links, social media links,
 * and copyright information.
 *
 * The footer has separate desktop and mobile layouts. On mobile devices,
 * navigation sections can be expanded or collapsed individually.
 *
 * @returns {JSX.Element} The responsive website footer.
 */
const Footer = () => {
  const [openSection, setOpenSection] = useState(null);

  const toggleSection = (section) => {
    setOpenSection((current) => (current === section ? null : section));
  };

  return (
    <footer className="text-xl">
      <div className="bg-[#f4901a] text-white pt-5">
        <div className="mx-auto max-w-7xl px-4">
          {/* DESKTOP FOOTER */}
          <div className="hidden min-[601px]:block">
            <div className="flex justify-around gap-6">
              <div className="flex flex-col">
                <h2 className="font-bold">Tietoa meistä</h2>
                <Link to="/contact">Ravintolat</Link>
                <Link to="/">Tietoa tästä ravintolasta</Link>
              </div>

              <div className="flex flex-col">
                <h2 className="font-bold">Tuotteet</h2>
                <Link to="/menu">Menu</Link>
              </div>

              <div className="flex flex-col">
                <h2 className="font-bold">Seuraa meitä</h2>
                <a href="#">Tiktok</a>
                <a href="#">Facebook</a>
                <a href="#">Instagram</a>
                <a href="#">Youtube</a>
              </div>
            </div>
          </div>

          {/* MOBILE FOOTER */}
          <div className="text-center min-[601px]:hidden">
            {[
              {
                id: 'about',
                title: 'Tietoa meistä',
                links: [
                  {label: 'Ravintolat', to: '/contact'},
                  {label: 'Tietoa tästä ravintolasta', to: '/'},
                ],
              },
              {
                id: 'products',
                title: 'Tuotteet',
                links: [{label: 'Menu', to: '/menu'}],
              },
              {
                id: 'social',
                title: 'Seuraa meitä',
                links: [
                  {label: 'Tiktok', href: '#'},
                  {label: 'Facebook', href: '#'},
                  {label: 'Instagram', href: '#'},
                  {label: 'Youtube', href: '#'},
                ],
              },
            ].map((section) => (
              <div key={section.id} className="py-1">
                <button
                  type="button"
                  onClick={() => toggleSection(section.id)}
                  className="font-bold"
                  aria-expanded={openSection === section.id}
                >
                  {section.title}
                  <span>{openSection === section.id ? ' -' : ' +'}</span>
                </button>

                {openSection === section.id && (
                  <div className="flex flex-col">
                    {section.links.map((link) =>
                      link.to ? (
                        <Link key={link.label} to={link.to}>
                          {link.label}
                        </Link>
                      ) : (
                        <a key={link.label} href={link.href}>
                          {link.label}
                        </a>
                      ),
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* COPYRIGHT */}
          <div className="min-h-12 flex items-center justify-center">
            <p className="p-2.5 text-center">
              © 2026 Ravintola Kevätkääryle. Kaikki oikeudet pidätetään.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
