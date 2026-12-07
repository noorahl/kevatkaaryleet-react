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
import CartView from './views/CartView';
import OrderStatusView from './views/OrderStatusView';
import {CartProvider} from './contexts/cartContext';

const App = () => {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <UserRoleProvider>
        <UserProvider>
          <RestaurantProvider>
            <CartProvider>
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
                  <Route path="/cart" element={<CartView />} />
                  <Route path="/order-status" element={<OrderStatusView />} />

                  <Route path="/admin">
                    <Route path="login" element={<Login />} />
                    <Route path="settings" element={<Settings />} />
                  </Route>
                </Route>
              </Routes>
            </CartProvider>
          </RestaurantProvider>
        </UserProvider>
      </UserRoleProvider>
    </BrowserRouter>
  );
};
export default App;
