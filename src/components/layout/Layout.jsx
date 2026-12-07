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
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
};
export default Layout;
