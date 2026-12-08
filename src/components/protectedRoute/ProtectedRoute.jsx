import {Navigate, Outlet, useLocation} from 'react-router';
import {useUserContext, useUserRoleContext} from '../../hooks/contextHooks';

/**
 * Protects routes based on the user's authentication status and role.
 *
 * Redirects unauthenticated users to the appropriate login page.
 * Redirects authenticated users who do not have the required role.
 *
 * Supports both nested routes using Outlet and direct child components.
 *
 * @param {Object} props - Component props.
 * @param {React.ReactNode} [props.children] - Optional child component to render.
 * @param {string} props.allowedRole - Required user role ('user' or 'admin').
 * @returns {JSX.Element} The protected content or a redirect.
 */
const ProtectedRoute = ({children, allowedRole}) => {
  const {user} = useUserContext();
  const {userRole} = useUserRoleContext();
  const location = useLocation();

  const isAdminRoute = location.pathname.includes('/admin');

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
