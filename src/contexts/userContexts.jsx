import {createContext, useState, useEffect} from 'react';
import {useAuth, useUser} from '../hooks/apiHooks';
import {useLocation, useNavigate} from 'react-router';
import {useUserRoleContext} from '../hooks/contextHooks.js';

const UserContext = createContext(null);

const UserProvider = ({children}) => {
  const {userRole, setUserRole} = useUserRoleContext();

  const [user, setUser] = useState(null);

  const {postLogin, postAdminLogin, postRegister} = useAuth();
  const {getUserByToken, getAdminByToken, updateUserData} = useUser();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogin = async (credentials) => {
    try {
      let userData;
      if (location.pathname.includes('/admin')) {
        userData = await postAdminLogin(credentials);
        setUserRole('admin');
        navigate('/admin/settings');
      } else {
        userData = await postLogin(credentials);
        setUserRole('user');
        navigate('/user');
      }
      setUser(userData.user);
    } catch (e) {
      console.log(e.message);
    }
  };

  const handleRegister = async (registerData) => {
    try {
      const registerResults = await postRegister(registerData);

      setUserRole('user');

      const token = localStorage.getItem('token');

      const currentUser = await getUserByToken(token);

      setUser(currentUser);

      navigate('/user');

      return registerResults;
    } catch (e) {
      console.log(e.message);
    }
  };

  const handleLogout = () => {
    try {
      localStorage.clear();
      setUser(null);
      setUserRole(null);
      navigate('/');
    } catch (e) {
      console.log(e.message);
    }
  };

  const handleAutoLogin = async () => {
    try {
      const token = localStorage.getItem('token');

      if (!token) {
        return;
      }

      let currentUser;

      if (userRole === 'user') {
        currentUser = await getUserByToken(token);
        setUser(currentUser);
        navigate(location.pathname);
      } else if (userRole === 'admin') {
        currentUser = await getAdminByToken(token);
        setUser(currentUser);
        navigate(location.pathname);
      } else {
        return;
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

  const handleUpdateUser = async (userData) => {
    try {
      const token = localStorage.getItem('token');

      const answer = await updateUserData(token, user.user_id, userData);

      setUser((previousUser) => ({
        ...previousUser,
        ...userData,
      }));

      return answer;
    } catch (error) {
      console.log(error.message);
    }
  };

  return (
    <UserContext.Provider
      value={{
        user,
        setUser,
        handleLogin,
        handleLogout,
        handleAutoLogin,
        handleRegister,
        handleUpdateUser,
      }}
    >
      {children}
    </UserContext.Provider>
  );
};
export {UserProvider, UserContext};
