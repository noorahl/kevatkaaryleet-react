import './App.css';

import {Route, BrowserRouter, Routes} from 'react-router';
import {UserProvider} from './contexts/userContexts';
import {UserRoleProvider} from './contexts/userRoleContexts';
import Login from './views/login';
import Layout from './components/Layout';
import Home from './views/Home';
import Menu from './views/Menu';
import ContactInformation from './views/ContactInformation';

import Settings from './views/Settings';
import ChangeUserView from './views/ChangeUserView';
import {RestaurantProvider} from './contexts/restaurantContext';

const App = () => {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <UserRoleProvider>
        <UserProvider>
          <RestaurantProvider>
            <Routes>
              <Route element={<Layout />}>
                <Route path="/" element={<Home />} />
                <Route path="/login" element={<Login />} />
                <Route path="/menu" element={<Menu />} />
                <Route
                  path="/contactInformation"
                  element={<ContactInformation />}
                />
                <Route path="/user" element={<ChangeUserView />} />

                <Route path="/admin">
                  <Route path="login" element={<Login />} />
                  <Route path="settings" element={<Settings />} />
                </Route>
              </Route>
            </Routes>
          </RestaurantProvider>
        </UserProvider>
      </UserRoleProvider>
    </BrowserRouter>
  );
};
export default App;
