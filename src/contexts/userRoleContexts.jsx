import {createContext, useContext, useState} from 'react';

const UserRoleContext = createContext(null);

const UserRoleProvider = ({children}) => {
  const token = localStorage.getItem('token');

  const [userRole, setUserRole] = useState(null);

  return (
    <UserRoleContext.Provider value={{userRole, setUserRole}}>
      {children}
    </UserRoleContext.Provider>
  );
};

export {UserRoleProvider, UserRoleContext};
