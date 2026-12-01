import {useContext} from 'react';
import {UserContext} from '../contexts/userContexts.jsx';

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

export {useUserContext};
