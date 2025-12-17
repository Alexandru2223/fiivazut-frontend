import { useEffect } from 'react';
import { useAuth0 } from '@auth0/auth0-react';
import { useUserStore } from '../../state/user.store';
import type { AppUser, UserRole } from '../../types/user';
import { initializeApiClient } from '../../api/client';
import { getCurrentUser } from '../../api/auth.api';

/**
 * Mapare rol din backend (BUSINESSOWNER / VIDEOGRAPHER) la rol intern (business / videographer)
 */
function mapBackendRole(role: string | null): UserRole {
  if (!role) return null;

  const normalized = role.toUpperCase();

  if (normalized === 'BUSINESSOWNER') return 'business';
  if (normalized === 'VIDEOGRAPHER') return 'videographer';

  return null;
}

/**
 * Hook pentru bootstrap - verifică starea user-ului după autentificare
 * Face API call real către backend pentru a verifica profilul user-ului
 */
export function useBootstrap() {
  const { user, isAuthenticated, isLoading: authLoading, getAccessTokenSilently } = useAuth0();
  const { setAuthUser, setAppUser, setReady, setLoading, isLoading } = useUserStore();

  useEffect(() => {
    if (authLoading) {
      setLoading(true);
      return;
    }

    if (!isAuthenticated || !user) {
      setAuthUser(null);
      setAppUser(null);
      setReady(true);
      setLoading(false);
      return;
    }

    // Setăm user-ul din Auth0
    setAuthUser({
      id: user.sub || '',
      email: user.email || '',
      name: user.name,
      picture: user.picture,
    });

    // Inițializăm API Client-ul cu token getter-ul
    initializeApiClient(getAccessTokenSilently);

    // Facem API call real către backend pentru a verifica profilul
    setLoading(true);

    const fetchUserProfile = async () => {
      try {
        const profileResponse = await getCurrentUser();

        if (profileResponse) {
          // User-ul are profil în platformă - mapează răspunsul la AppUser
          const fullName = `${profileResponse.firstName} ${profileResponse.lastName}`.trim();

          const appUser: AppUser = {
            id: profileResponse.auth0Id || profileResponse.email,
            email: profileResponse.email,
            role: mapBackendRole(profileResponse.role),
            // Dacă backend-ul întoarce un user, considerăm onboarding-ul complet
            onboardingStatus: 'completed',
            name: fullName || undefined,
          };

          setAppUser(appUser);
        } else {
          // User-ul nu are profil în platformă - trebuie onboarding
          setAppUser(null);
        }
      } catch (error) {
        // Dacă API-ul returnează 404 sau altă eroare, user-ul nu are profil
        console.error('Error fetching user profile:', error);
        setAppUser(null);
      } finally {
        setReady(true);
        setLoading(false);
      }
    };

    fetchUserProfile();
  }, [user, isAuthenticated, authLoading, getAccessTokenSilently, setAuthUser, setAppUser, setReady, setLoading]);

  return {
    isLoading: isLoading || authLoading,
    isReady: useUserStore((state) => state.isReady),
  };
}

