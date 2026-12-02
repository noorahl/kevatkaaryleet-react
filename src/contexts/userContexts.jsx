import {createContext, useState, useEffect} from 'react';
import {useAuth, useUser} from '../hooks/apiHooks';
import {useLocation, useNavigate} from 'react-router';
import {useUserRoleContext} from '../hooks/contextHooks.js';

const UserContext = createContext(null);

const UserProvider = ({children}) => {
  const {userRole} = useUserRoleContext();

  const [user, setUser] = useState(null);
  const {postLogin, postAdminLogin} = useAuth();
  const {getUserByToken} = useUser();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogin = async (credentials) => {
    try {
      let userData;
      if (userRole === 'admin') {
        userData = await postAdminLogin(credentials);
      } else {
        userData = await postLogin(credentials);
      }
      setUser(userData.user);
    } catch (e) {
      console.log(e.message);
    }
  };

  const handleLogout = () => {
    try {
      localStorage.clear();
      setUser(null);
      navigate('/');
    } catch (e) {
      console.log(e.message);
    }
  };

  const handleAutoLogin = async () => {
    try {
      const token = localStorage.getItem('token');
      if (token) {
        const user = await getUserByToken(token);
        setUser(user);

        navigate(location.pathname);
      }
    } catch (e) {
      console.log(e.message);
    }
  };

  useEffect(() => {
    const autoLogin = async () => {
      handleAutoLogin();
    };

    autoLogin();
  }, []);

  return (
    <UserContext.Provider
      value={{user, setUser, handleLogin, handleLogout, handleAutoLogin}}
    >
      {children}
    </UserContext.Provider>
  );
};
export {UserProvider, UserContext};
