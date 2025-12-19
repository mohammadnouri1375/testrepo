type RegistrationStatusType = 
"PENDING_IDENTITY"| "PENDING_BIRTH"| "PENDING_RESIDENCE"| "PENDING_DOCUMENTS"| "PENDING_ESTABLISHMENT"| 
"PENDING_ACTIVITY"| "COMPLETED"| "PENDING_APPROVAL"| "APPROVED"| "REJECTED"

type RequestStatusType = 
 "PENDING_PLAYER"| "PLAYER_APPROVED"| "PLAYER_REJECTED"| "PENDING_CITY_BOARD"| "CITY_BOARD_APPROVED"|
 "CITY_BOARD_REJECTED"| "PENDING_CITY_PAYMENT"| "CITY_PAYMENT_COMPLETED"| "PENDING_BOARD"| "BOARD_APPROVED"| 
 "BOARD_REJECTED"| "PENDING_BOARD_PAYMENT"| "BOARD_PAYMENT_COMPLETED"| "COMPLETED"| "CANCELLED"


type RespondActionType = "approve" | "reject"

type ListedResponseType <T>= {
  count: number;
  next: string | null;
  previous: string | null;
  results: T[];
}


type UsersBoardSimpleApprovalCreateType = {
  mobile_number ?: string;
  role ?: "PLAYER" | "COACH" | "REFEREE" | "TECHNICAL_SUPERVISOR" | "CLUB";
  action?: "approve" | "reject";
  notes?: string;
}


export type { RegistrationStatusType, RequestStatusType, ListedResponseType, RespondActionType, UsersBoardSimpleApprovalCreateType };