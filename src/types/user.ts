export type UserRole = 'business' | 'videographer' | null;

export type OnboardingStatus = 'not_started' | 'in_progress' | 'completed';

export interface AppUser {
  id: string;
  email: string;
  role: UserRole;
  onboardingStatus: OnboardingStatus;
  name?: string;
}

export interface UserState {
  authUser: {
    id: string;
    email: string;
    name?: string;
    picture?: string;
  } | null;
  appUser: AppUser | null;
  isReady: boolean;
  isLoading: boolean;
}

