import { useAuth0 } from '@auth0/auth0-react';
import { useEffect, useState } from 'react';

/**
 * Hook simplu pentru a obține access token-ul din Auth0
 * 
 * Exemplu de utilizare:
 * ```tsx
 * const { token, isLoading, error } = useAuthToken();
 * 
 * if (token) {
 *   // Folosește token-ul pentru API calls
 *   fetch('/api/endpoint', {
 *     headers: {
 *       'Authorization': `Bearer ${token}`
 *     }
 *   });
 * }
 * ```
 */
export function useAuthToken() {
  const { getAccessTokenSilently, isAuthenticated, isLoading } = useAuth0();
  const [token, setToken] = useState<string | null>(null);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    if (!isAuthenticated || isLoading) {
      setToken(null);
      return;
    }

    const fetchToken = async () => {
      try {
        const accessToken = await getAccessTokenSilently();
        setToken(accessToken);
        setError(null);
      } catch (err) {
        const error = err instanceof Error ? err : new Error('Failed to get token');
        setError(error);
        setToken(null);
      }
    };

    fetchToken();
  }, [isAuthenticated, isLoading, getAccessTokenSilently]);

  return {
    token,
    isLoading,
    error,
    isAuthenticated,
  };
}

