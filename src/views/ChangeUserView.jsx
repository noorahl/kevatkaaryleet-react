import {Navigate} from 'react-router';
import {useUserRoleContext} from '../hooks/contextHooks.js';

import UserView from '../components/user/UserView.jsx';

/**
 * Displays the appropriate view based on the user's role.
 *
 * @returns {JSX.Element | null} The user view, a redirect, or null.
 */
const ChangeUserView = () => {
  const {userRole} = useUserRoleContext();

  if (userRole === 'user') {
    return <UserView />;
  }

  if (userRole === 'admin') {
    return <Navigate to="/admin/settings" replace />;
  }

  return null;
};

export default ChangeUserView;
