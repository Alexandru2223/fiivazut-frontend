import { apiClient } from './client';
import type {
  OfferDTO,
  OfferStatusFilterDTO,
  BriefDTO,
} from '../types/api';

/**
 * Listează ofertele pentru un brief al business-ului curent.
 * GET /api/brief/me/{briefId}/offers
 */
export async function getBriefOffers(briefId: number | string): Promise<OfferDTO[]> {
  return apiClient.get<OfferDTO[]>(`/brief/me/${briefId}/offers`);
}

/**
 * Listează toate ofertele pentru business-ul curent, cu filtru de status.
 * GET /api/offer/me/list?status={status}
 */
export async function getMyOffers(status: OfferStatusFilterDTO = 'ALL'): Promise<OfferDTO[]> {
  const query = encodeURIComponent(status);
  return apiClient.get<OfferDTO[]>(`/offer/me/list?status=${query}`);
}

/**
 * Acceptă o ofertă (doar pentru business owner).
 * PUT /api/offer/me/{offerId}/accept
 * Returnează BriefDTO updatat.
 */
export async function acceptOffer(offerId: number | string): Promise<BriefDTO> {
  return apiClient.put<BriefDTO>(`/offer/me/${offerId}/accept`);
}

/**
 * Respinge o ofertă (doar pentru business owner).
 * PUT /api/offer/me/{offerId}/reject
 * Returnează OfferDTO updatat.
 */
export async function rejectOffer(offerId: number | string): Promise<OfferDTO> {
  return apiClient.put<OfferDTO>(`/offer/me/${offerId}/reject`);
}


