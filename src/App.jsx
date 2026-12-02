import './App.css';
import {Route, BrowserRouter, Routes} from 'react-router';
import {UserProvider} from './contexts/userContexts';
import {UserRoleProvider} from './contexts/userRoleContexts';
import Login from './views/login';
import Layout from './components/Layout';
import Home from './views/Home';
import Menu from './views/Menu';

const App = () => {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <UserProvider>
        <UserRoleProvider>
          <Routes>
            <Route element={<Layout />}>
              <Route path="/" element={<Home />}></Route>
              <Route path="/login" element={<Login />} />
              <Route path="/menu" element={<Menu />} />

              <Route path="/admin">
                <Route path="login" element={<Login />} />
              </Route>
            </Route>
          </Routes>
        </UserRoleProvider>
      </UserProvider>
    </BrowserRouter>
  );
};
export default App;
