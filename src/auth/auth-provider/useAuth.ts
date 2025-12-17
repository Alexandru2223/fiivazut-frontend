import { useAuth0 } from '@auth0/auth0-react';

/**
 * Hook pentru a obține informații despre autentificare și token-uri
 */
export function useAuth() {
  const auth0 = useAuth0();

  /**
   * Obține access token-ul pentru API calls
   */
  const getAccessToken = async (): Promise<string | null> => {
    try {
      if (!auth0.isAuthenticated) {
        return null;
      }

      const token = await auth0.getAccessTokenSilently();
      return token;
    } catch (error) {
      console.error('Error getting access token:', error);
      return null;
    }
  };

  /**
   * Obține ID token-ul (conține informații despre user)
   */
  const getIdToken = async (): Promise<string | null> => {
    try {
      if (!auth0.isAuthenticated || !auth0.user) {
        return null;
      }

      // Pentru ID token, trebuie să folosim getAccessTokenSilently cu opțiuni
      // sau să accesăm direct din user object dacă este disponibil
      const token = await auth0.getAccessTokenSilently({
        authorizationParams: {
          audience: undefined, // sau audience-ul tău dacă ai unul
        },
      });
      return token;
    } catch (error) {
      console.error('Error getting ID token:', error);
      return null;
    }
  };

  return {
    ...auth0,
    getAccessToken,
    getIdToken,
  };
}

