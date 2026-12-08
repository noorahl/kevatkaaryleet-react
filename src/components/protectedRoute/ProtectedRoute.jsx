import {Navigate, Outlet, useLocation} from 'react-router';
import {useUserContext, useUserRoleContext} from '../../hooks/contextHooks';

const ProtectedRoute = ({children, allowedRole}) => {
  const {user} = useUserContext();
  const {userRole} = useUserRoleContext();
  const location = useLocation();

  const isAdminRoute = location.pathname.includes('/admin');

  console.log('User:', user);
  console.log('User role:', userRole);
  console.log('Allowed role:', allowedRole);
  console.log('Token:', localStorage.getItem('token'));

  if (!user) {
    return <Navigate to={isAdminRoute ? '/admin/login' : '/login'} replace />;
  }

  if (userRole !== allowedRole) {
    return (
      <Navigate to={userRole === 'admin' ? '/admin/login' : '/'} replace />
    );
  }

  return children || <Outlet />;
};

export default ProtectedRoute;
