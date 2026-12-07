import {createContext, useState} from 'react';
import {jwtDecode} from 'jwt-decode';

/**
 * Context for accessing and updating the user's role.
 */
const UserRoleContext = createContext(null);

/**
 * Provides the user's role through context.
 *
 * @param {Object} props - Component props.
 * @param {React.ReactNode} props.children - Child components.
 * @returns {JSX.Element} The user role context provider.
 */
const UserRoleProvider = ({children}) => {
  const token = localStorage.getItem('token');

  const decodedToken = token ? jwtDecode(token) : null;

  const [userRole, setUserRole] = useState(decodedToken?.role || null);

  return (
    <UserRoleContext.Provider value={{userRole, setUserRole}}>
      {children}
    </UserRoleContext.Provider>
  );
};

export {UserRoleProvider, UserRoleContext};
