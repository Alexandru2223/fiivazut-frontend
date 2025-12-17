import { Navigate } from 'react-router-dom';
import { useAuth0 } from '@auth0/auth0-react';
import { useUserStore } from '../../state/user.store';

interface RequirePublicProps {
  children: React.ReactNode;
}

/**
 * Guard care protejează rutele publice - redirectează utilizatorii autentificați
 */
export function RequirePublic({ children }: RequirePublicProps) {
  const { isAuthenticated } = useAuth0();
  const { appUser, isReady } = useUserStore();

  if (!isReady) {
    return null;
  }

  // Dacă este autentificat și are profil complet, redirect la dashboard
  if (isAuthenticated && appUser && appUser.onboardingStatus === 'completed') {
    if (appUser.role === 'business') {
      return <Navigate to="/app/business" replace />;
    }
    if (appUser.role === 'videographer') {
      return <Navigate to="/app/videographer" replace />;
    }
  }

  // Dacă este autentificat dar nu are profil complet, redirect la onboarding
  if (isAuthenticated && (!appUser || appUser.onboardingStatus !== 'completed')) {
    return <Navigate to="/onboarding/role" replace />;
  }

  return <>{children}</>;
}

