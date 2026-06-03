// ─────────────────────────────────────────────────────────
// ProtectedRoute.jsx  —  Guards private pages.
//
// If the user is not logged in, or doesn't have the right
// role, they get redirected to the login page instead of
// seeing the protected content.
// ─────────────────────────────────────────────────────────

import { Navigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';

// requiredRole: 'customer' | 'admin'
export default function ProtectedRoute({ requiredRole, children }) {
  const { auth } = useApp();

  if (!auth) {
    // Not logged in at all → send to login
    return <Navigate to={`/login/${requiredRole}`} replace />;
  }

  if (auth.role !== requiredRole) {
    // Logged in but wrong role (e.g. customer trying to reach /admin)
    return <Navigate to={`/login/${requiredRole}`} replace />;
  }

  // All good — render the protected page
  return children;
}
