import {Navigate} from 'react-router';
import {useUserRoleContext} from '../hooks/contextHooks.js';

import UserView from '../components/UserView.jsx';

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
