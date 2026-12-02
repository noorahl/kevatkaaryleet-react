import {useContext} from 'react';
import {UserContext} from '../contexts/userContexts.jsx';
import {UserRoleContext} from '../contexts/userRoleContexts.jsx';

/**
 * Custom hook that provides access to the user context.
 *
 * @returns {Object} The current user context value.
 * @throws {Error} If called outside of a `UserProvider`.
 */
const useUserContext = () => {
  const context = useContext(UserContext);

  if (!context) {
    throw new Error('useUserContext must be used within an UserProvider');
  }

  return context;
};

/**
 * Custom hook that provides access to the user role context.
 *
 * @returns {Object} The current user role context value.
 * @throws {Error} If called outside of a `UserRoleProvider`.
 */
const useUserRoleContext = () => {
  const context = useContext(UserRoleContext);

  if (!context) {
    throw new Error(
      'useUserRoleContext must be used within an UserRoleProvider',
    );
  }

  return context;
};

export {useUserContext, useUserRoleContext};
