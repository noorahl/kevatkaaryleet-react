import Footer from './Footer.jsx';
import Header from './Header.jsx';
import {Outlet} from 'react-router';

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
