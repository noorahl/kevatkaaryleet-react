import {lazy, Suspense} from 'react';
import {Route, BrowserRouter, Routes} from 'react-router';

import {UserProvider} from './contexts/userContexts';
import {UserRoleProvider} from './contexts/userRoleContexts';
import {RestaurantProvider} from './contexts/restaurantContext';
import {CartProvider} from './contexts/cartContext';
import ProtectedRoute from './components/protectedRoute/ProtectedRoute';

import Layout from './components/layout/Layout';

/**
 * Root application component that configures providers, routing and page
 * loading for the restaurant application.
 *
 * @component
 * @returns {JSX.Element} Application route tree.
 */
// Lazy-loaded pages
const Login = lazy(() => import('./views/login'));
const Home = lazy(() => import('./views/Home'));
const Menu = lazy(() => import('./views/Menu'));
const ContactInformation = lazy(() => import('./views/ContactInformation'));
const Settings = lazy(() => import('./views/Settings'));
const ChangeUserView = lazy(() => import('./views/ChangeUserView'));
const CartView = lazy(() => import('./views/CartView'));
const OrderStatusView = lazy(() => import('./views/OrderStatusView'));

const App = () => {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <UserRoleProvider>
        <UserProvider>
          <RestaurantProvider>
            <CartProvider>
              <Suspense
                fallback={
                  <div className="flex min-h-screen items-center justify-center">
                    <p>Loading...</p>
                  </div>
                }
              >
                <Routes>
                  <Route element={<Layout />}>
                    <Route path="/" element={<Home />} />
                    <Route path="/login" element={<Login />} />
                    <Route path="/menu" element={<Menu />} />
                    <Route
                      path="/contactInformation"
                      element={<ContactInformation />}
                    />
                    <Route element={<ProtectedRoute allowedRole={'user'} />}>
                      <Route path="/user" element={<ChangeUserView />} />
                    </Route>
                    <Route path="/cart" element={<CartView />} />
                    <Route path="/order-status" element={<OrderStatusView />} />

                    <Route path="/admin">
                      <Route path="login" element={<Login />} />
                      <Route element={<ProtectedRoute allowedRole={'admin'} />}>
                        <Route path="settings" element={<Settings />} />
                      </Route>
                    </Route>
                  </Route>
                </Routes>
              </Suspense>
            </CartProvider>
          </RestaurantProvider>
        </UserProvider>
      </UserRoleProvider>
    </BrowserRouter>
  );
};
export default App;
