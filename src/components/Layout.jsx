import Footer from './Footer.jsx';
import Header from './Header.jsx';
import {Outlet} from 'react-router';

/**
 * Provides the main page layout with a header, content area,
 * and footer. Renders the active route using Outlet.
 *
 * @returns {JSX.Element} The main layout component.
 */
const Layout = () => {
  return (
    <>
      <Header />
      <main>
        <Outlet />
      </main>
      <Footer />
    </>
  );
};
export default Layout;
