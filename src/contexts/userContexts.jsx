import {createContext, useState, useEffect} from 'react';
import {useAuth, useUser} from '../hooks/apiHooks';
import {useLocation, useNavigate} from 'react-router';
import {useUserRoleContext} from '../hooks/contextHooks.js';

const UserContext = createContext(null);

/**
 * Provides user authentication and account management functionality
 * through context, including login, registration, logout, and user updates.
 *
 * @param {Object} props - Component props.
 * @param {React.ReactNode} props.children - Child components.
 * @returns {JSX.Element} The user context provider.
 */
const UserProvider = ({children}) => {
  const {userRole, setUserRole} = useUserRoleContext();

  const [user, setUser] = useState(null);

  const {postLogin, postAdminLogin, postRegister} = useAuth();
  const {getUserByToken, getAdminByToken, updateUserData} = useUser();
  const navigate = useNavigate();
  const location = useLocation();

  /**
   * Handles user or admin login and navigates to the appropriate page.
   *
   * @param {Object} credentials - Login credentials.
   */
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
        navigate('/');
      }
      setUser(userData.user);
    } catch (e) {
      console.log(e.message);
    }
  };

  /**
   * Registers a new user, retrieves their information, and opens profile editing.
   *
   * @param {Object} registerData - New user registration data.
   * @returns {Promise<Object>} Registration response.
   */
  const handleRegister = async (registerData) => {
    try {
      const registerResults = await postRegister(registerData);

      setUserRole('user');

      const token = localStorage.getItem('token');

      const currentUser = await getUserByToken(token);

      setUser(currentUser);

      navigate('/user', {state: {openEditForm: true}});

      return registerResults;
    } catch (e) {
      console.log(e.message);
    }
  };

  /**
   * Logs out the current user, clears local storage, and navigates to the home page.
   */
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

  /**
   * Automatically logs in the user using the stored authentication token.
   * Retrieves user or admin information based on the current user role.
   */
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

  /**
   * Checks for an existing authentication token and attempts automatic login
   * when the provider is mounted.
   */
  useEffect(() => {
    const autoLogin = async () => {
      handleAutoLogin();
    };

    autoLogin();
  }, []);

  useEffect(() => {
    const autoLogin = async () => {
      handleAutoLogin();
    };

    autoLogin();
  }, []);

  /**
   * Automatic logout after 30 min idle time.
   */
  useEffect(() => {
    if (!user) return;

    let timeout;

    const resetTimer = () => {
      clearTimeout(timeout);

      timeout = setTimeout(
        () => {
          handleLogout();
        },
        30 * 60 * 1000,
      );
    };

    const events = [
      'mousemove',
      'mousedown',
      'keydown',
      'scroll',
      'touchstart',
      'click',
    ];

    events.forEach((event) => {
      window.addEventListener(event, resetTimer);
    });

    resetTimer();

    return () => {
      clearTimeout(timeout);

      events.forEach((event) => {
        window.removeEventListener(event, resetTimer);
      });
    };
  }, [user]);

  /**
   * Automatic storage Authentication token clearing after closing website.
   */
  useEffect(() => {
    const handleBeforeUnload = () => {
      localStorage.removeItem('token');
    };

    window.addEventListener('beforeunload', handleBeforeUnload);

    return () => {
      window.removeEventListener('beforeunload', handleBeforeUnload);
    };
  }, []);

  /**
   * Updates the current user's information and refreshes the user state.
   *
   * @param {Object} userData - The updated user information.
   * @returns {Promise<Object>} The server response.
   */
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
