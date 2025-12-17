import { apiClient } from './client';

export interface CreateBriefRequest {
  title: string;
  videoType: string;
  description: string;
  budgetRange: string;
  deadline: string;
  location?: string;
  deliverables?: string;
}

export interface BriefUser {
  auth0Id: string | null;
  email: string;
  firstName: string;
  lastName: string;
  id: string;
  role: string;
}

export interface Brief {
  id: number;
  title: string;
  description: string;
  budgetRange: string;
  deadline: string;
  location: string | null;
  deliverables: string | null;
  status: string;
  createdAt: string;
  updatedAt: string;
  videoType: string;
  user: BriefUser;
}

/**
 * Creează un brief nou.
 * Va apela POST /api/brief/create (bazat pe API_BASE_URL + "/brief/create").
 */
export async function createBrief(data: CreateBriefRequest) {
  const response = await apiClient.postRaw('/brief/create', data);

  if (response.status !== 200) {
    let errorMessage = `Request failed with status ${response.status}`;

    try {
      const body = await response.json();
      if (body && typeof body === 'object' && 'message' in body && typeof body.message === 'string') {
        errorMessage = body.message;
      }
    } catch {
      // dacă nu putem parsa JSON, păstrăm mesajul generic
    }

    const error = new Error(errorMessage) as Error & { status?: number };
    error.status = response.status;
    throw error;
  }

  // dacă backend-ul întoarce un body JSON, îl returnăm, altfel null
  try {
    return await response.json();
  } catch {
    return null;
  }
}

/**
 * Actualizează un brief existent al business-ului curent.
 * PUT /api/brief/me/{briefId}
 * Returnează BriefDTO actualizat.
 */
export async function updateMyBrief(briefId: number | string, data: CreateBriefRequest): Promise<Brief> {
  return apiClient.put<Brief>(`/brief/me/${briefId}`, data);
}

/**
 * Listează toate brief-urile pentru business-ul curent.
 * GET /api/brief/me/list
 */
export async function getMyBriefs(status: string = 'ALL'): Promise<Brief[]> {
  const query = encodeURIComponent(status);
  return apiClient.get<Brief[]>(`/brief/me/list?status=${query}`);
}

/**
 * Obține detaliile pentru un brief al business-ului curent.
 * GET /api/brief/me/{briefId}
 */
export async function getMyBriefById(briefId: number | string): Promise<Brief> {
  return apiClient.get<Brief>(`/brief/me/${briefId}`);
}

/**
 * Închide un brief al business-ului curent.
 * PUT /api/brief/me/{briefId}/close
 * Se consideră succes doar dacă status-ul este 201.
 */
export async function closeMyBrief(briefId: number | string): Promise<void> {
  const response = await apiClient.putRaw(`/brief/me/${briefId}/close`);

  if (response.status !== 201) {
    let errorMessage = `Request failed with status ${response.status}`;

    try {
      const body = await response.json();
      if (body && typeof body === 'object' && 'message' in body && typeof body.message === 'string') {
        errorMessage = body.message;
      }
    } catch {
      // nu putem parsa JSON - păstrăm mesajul generic
    }

    const error = new Error(errorMessage) as Error & { status?: number };
    error.status = response.status;
    throw error;
  }
}

