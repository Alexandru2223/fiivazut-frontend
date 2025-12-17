import { Navigate } from 'react-router-dom';
import { useAuth0 } from '@auth0/auth0-react';

interface RequireAuthProps {
  children: React.ReactNode;
}

/**
 * Guard care protejează rutele și cere autentificare
 */
export function RequireAuth({ children }: RequireAuthProps) {
  const { isAuthenticated, isLoading } = useAuth0();

  if (isLoading) {
    return (
      <div className="app-shell">
        <div className="loading-state">
          <div className="loading-text">Se încarcă...</div>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/" replace />;
  }

  return <>{children}</>;
}

