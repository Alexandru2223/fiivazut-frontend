import { Navigate } from 'react-router-dom';
import { useUserStore } from '../../state/user.store';

interface RequireOnboardingCompleteProps {
  children: React.ReactNode;
}

/**
 * Guard care protejează rutele care necesită onboarding complet
 * (ex: dashboard-uri)
 */
export function RequireOnboardingComplete({ children }: RequireOnboardingCompleteProps) {
  const { appUser, isReady } = useUserStore();

  if (!isReady) {
    return null;
  }

  // Dacă nu are profil sau onboarding nu este complet, redirect la onboarding
  if (!appUser || appUser.onboardingStatus !== 'completed') {
    return <Navigate to="/onboarding/role" replace />;
  }

  return <>{children}</>;
}

