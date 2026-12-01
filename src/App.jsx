import './App.css';
import {Route, BrowserRouter, Routes} from 'react-router';
import {UserProvider} from './contexts/userContexts';
import Login from './views/login';
import Layout from './components/Layout';
import Home from './views/Home';

const App = () => {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <UserProvider>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<Home />}></Route>
            <Route path="/login" element={<Login />} />
          </Route>
        </Routes>
      </UserProvider>
    </BrowserRouter>
  );
};
export default App;
