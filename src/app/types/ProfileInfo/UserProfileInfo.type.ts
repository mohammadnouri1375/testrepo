import { RoleType } from '../Auth/Role.type';
import { ListedResponseType } from '../GeneralTypes/GeneralTypes.type';

export type UserProfileInfoRequestType = {
  full_name?: string;
  latin_full_name?: string;
  mobile_number?: string;
  email?: string;
  father_name?: string;
  latin_father_name?: string;
  national_number?: string;
  identity_certificate_number?: string;
  phone_number?: string;
  education_level?: number;
  major?: string;
  father_job?: string;
  mother_job?: string;
  date_of_birth?: string; // e.g. "2025-09-16"
  gender?: number;
  blood_type?: number;
  nationality?: number;
  country?: number;
  birth_province?: number;
  birth_city?: number;
  residence_province?: number;
  residence_city?: number;
  postal_code?: string;
  address?: string;

  // Photos
  id_photo?: File | string;
  identity_certificate_photo?: File | string;
  identity_card_photo?: File | string;
  identity_certificate_description_photo?: File | string;

  // Coaching
  coaching_qualification_level?: number;
  coaching_qualification_number?: string;
  date_of_issue_coaching_qualification?: string;
  coaching_qualification_photo?: File | string;

  // Referee
  referee_qualification_level?: number;
  // referee_qualification_number?: string;
  date_of_issue_referee_qualification?: string;
  referee_qualification_photo?: File | string;

  // Club
  club_name?: string;
  latin_club_name?: string;
  founder_full_name?: string;
  latin_founder_full_name?: string;
  manager_full_name?: string;
  latin_manager_full_name?: string;
  license_number?: string;
  founder_mobile_number?: string;
  manager_mobile_number?: string;
  club_code?: string;
  date_of_establishment?: string;
  province?: number;
  city?: number;
  province_of_places_of_activity?: number;
  city_of_places_of_activity?: number;
  postal_code_of_activity?: string;
  address_of_places_of_activity?: string;
  license_photo?: File | string;
  club_logo?: File | string;

  score?: number;
  rejection_reason?: string;

  registration_status?: UserRegistrationStatusType;
};

export type UserProfileInfoResponseType = {
  id: number;
  full_name?: string;
  latin_full_name?: string;
  mobile_number?: string;
  email?: string;
  father_name?: string;
  latin_father_name?: string;
  national_number?: string;
  identity_certificate_number?: string;
  phone_number?: string;
  education_level?: number;
  major?: string;
  father_job?: string;
  mother_job?: string;
  date_of_birth?: string; // e.g. "2025-09-16"
  gender?: number;
  blood_type?: number;
  nationality?: number;
  country?: number;
  birth_province?: number;
  birth_city?: number;
  residence_province?: number;
  residence_city?: number;
  postal_code?: string;
  address?: string;

  // Photos
  id_photo?: File | string;
  identity_certificate_photo?: File | string;
  identity_card_photo?: File | string;
  identity_certificate_description_photo?: File | string;

  // Coaching
  coaching_qualification_level?: number;
  coaching_qualification_number?: string;
  date_of_issue_coaching_qualification?: string;
  coaching_qualification_photo?: File | string;

  // Referee
  referee_qualification_level?: number;
  // referee_qualification_number?: string;
  date_of_issue_referee_qualification?: string;
  referee_qualification_photo?: File | string;

  // Club
  club_name?: string;
  latin_club_name?: string;
  founder_full_name?: string;
  latin_founder_full_name?: string;
  manager_full_name?: string;
  latin_manager_full_name?: string;
  license_number?: string;
  founder_mobile_number?: string;
  manager_mobile_number?: string;
  club_code?: string;
  date_of_establishment?: string;
  province?: number;
  city?: number;
  province_of_places_of_activity?: number;
  city_of_places_of_activity?: number;
  postal_code_of_activity?: string;
  address_of_places_of_activity?: string;
  license_photo?: File | string;
  club_logo?: File | string;

  workflow_info?: string;

  // User system
  last_login?: string; // ISO datetime
  is_superuser?: boolean;
  username?: string;
  score?: number;
  role?: RoleType;
  registration_status?: UserRegistrationStatusType;
  rejection_reason?: string;
  is_active?: boolean;
  is_staff?: boolean;
  created_at?: string; // ISO datetime
  updated_at?: string; // ISO datetime

  country_name?: string;
  education_level_name?: string;
  gender_name?: string;
  blood_type_name?: string;
  nationality_name?: string;
  birth_province_name?: string;
  birth_city_name?: string;
  residence_province_name?: string;
  residence_city_name?: string;
  assigned_club_name?: string;
  assigned_clubs_names?: string[];
  coaching_qualification_level_name?: string;
  referee_qualification_level_name?: string;
  province_name?: string;
  city_name?: string;
  province_of_places_of_activity_name?: string;
  city_of_places_of_activity_name?: string;
  assigned_clubs?: string[]; // for coach
  assigned_club?: string; // for player
  // Relations
  groups?: number[];
  user_permissions?: number[];

  expiration_date?: string;
  remaining_days?: number;
};

export type UserRegistrationStatusType =
  | 'PENDING_IDENTITY'
  | 'PENDING_BIRTH'
  | 'PENDING_RESIDENCE'
  | 'PENDING_DOCUMENTS'
  | 'PENDING_ESTABLISHMENT'
  | 'PENDING_ACTIVITY'
  | 'COMPLETED'
  | 'PENDING_APPROVAL'
  | 'APPROVED'
  | 'REJECTED'
  | 'WAITING_FOR_PAYMENT';
