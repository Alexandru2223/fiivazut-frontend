// Shared API DTOs and enums generated from backend contract

// --- ENUMS / string literals venite din backend ---

export type UserRoleDTO = 'BUSINESSOWNER' | 'VIDEOGRAPHER';

export type VideoTypeDTO =
  | 'COMMERCIAL'
  | 'CORPORATE'
  | 'SOCIAL'
  | 'EVENTS'
  | 'PRODUCT'
  | 'EDUCATIONAL'
  | 'OTHER';

export type BudgetRangeDTO =
  | 'UNDER_1000'
  | 'R_1000_3000'
  | 'R_3000_5000'
  | 'R_5000_10000'
  | 'R_10000_20000'
  | 'OVER_20000'
  | 'DISCUSS';

export type BriefStatusDTO =
  | 'DRAFT'
  | 'OPEN'
  | 'IN_PROGRESS'
  | 'CLOSED'
  | 'CANCELLED';

export type OfferStatusDTO = 'PENDING' | 'ACCEPTED' | 'REJECTED' | 'WITHDRAWN';

// pentru query param
export type OfferStatusFilterDTO = 'ALL' | OfferStatusDTO;

// --- DTO-uri ---

export interface UserDTO {
  id: number;
  auth0Id: string;
  firstName: string | null;
  lastName: string | null;
  email: string;
  role: UserRoleDTO | null;
}

export interface BriefDTO {
  id: number;
  user: UserDTO; // business owner
  title: string;
  videoType: VideoTypeDTO;
  description: string;
  budgetRange: BudgetRangeDTO;
  deadline: string; // "yyyy-MM-dd"
  location: string | null;
  deliverables: string | null;
  status: BriefStatusDTO;
  createdAt: string; // ISO 8601
  updatedAt: string; // ISO 8601
}

export interface OfferDTO {
  id: number;
  briefId: number;
  videographer: UserDTO; // role = 'VIDEOGRAPHER'
  amount: number; // BigDecimal -> number
  currency: string; // ex. "RON", "EUR"
  message: string | null;
  deliveryEstimateDays: number | null;
  status: OfferStatusDTO;
  createdAt: string; // ISO 8601
  updatedAt: string; // ISO 8601
}

export interface ApiErrorDTO {
  error: string;
  message: string;
}


