import { apiClient } from './client';

/**
 * API calls pentru autentificare și profil user
 *
 * Structura este aliniată cu răspunsul actual de la /user/me:
 * {
 *   "auth0Id": string | null,
 *   "email": string,
 *   "firstName": string,
 *   "lastName": string,
 *   "role": "BUSINESSOWNER" | "VIDEOGRAPHER"
 * }
 */
export interface UserProfileResponse {
  auth0Id: string | null;
  email: string;
  firstName: string;
  lastName: string;
  role: 'BUSINESSOWNER' | 'VIDEOGRAPHER' | null;
}

/**
 * Obține profilul user-ului curent
 * Returnează null dacă user-ul nu are profil (404) sau dacă apare o eroare
 */
export async function getCurrentUser(): Promise<UserProfileResponse | null> {
  try {
    return await apiClient.get<UserProfileResponse>('/user/me');
  } catch (error) {
    // Dacă este 404, user-ul nu are profil - nu este o eroare critică
    if (error instanceof Error && 'status' in error && (error as Error & { status: number }).status === 404) {
      return null;
    }
    // Pentru alte erori, logăm și returnăm null
    console.error('Error fetching user profile:', error);
    return null;
  }
}

/**
 * Actualizează profilul user-ului
 * (poți extinde tipul UserProfileResponse când backend-ul va permite update de câmpuri)
 */
export async function updateUserProfile(
  data: Partial<UserProfileResponse>
): Promise<UserProfileResponse> {
  return apiClient.put<UserProfileResponse>('/user/me', data);
}

