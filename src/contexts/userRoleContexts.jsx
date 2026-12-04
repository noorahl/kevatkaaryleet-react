import {createContext, useState} from 'react';
import {jwtDecode} from 'jwt-decode';

const UserRoleContext = createContext(null);

const UserRoleProvider = ({children}) => {
  const token = localStorage.getItem('token');

  console.log('Token from localStorage:', token);

  const decodedToken = token ? jwtDecode(token) : null;

  console.log('Decoded token:', decodedToken);

  const [userRole, setUserRole] = useState(decodedToken?.role || null);

  console.log('UserRoleProvider rendered with userRole:', userRole);

  return (
    <UserRoleContext.Provider value={{userRole, setUserRole}}>
      {children}
    </UserRoleContext.Provider>
  );
};

export {UserRoleProvider, UserRoleContext};
