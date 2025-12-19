export const EndPoints = {
  GET: {
    users_read: '/users/{id}/',
    users_clubs_read: '/users/clubs/{id}/',
    users_coaches_read: '/users/coaches/{id}/',
    users_players_read: '/users/players/{id}/',
    users_referees_read: '/users/referees/{id}/',
    users_technical_supervisors_read: '/users/technical-supervisors/{id}/',
    users_board_users_list: '/users/board/users/',
    users_board_users_read: '/users/board/users/{user_id}/',
    users_clubs_list: '/users/clubs/',
    users_coaches_list: '/users/coaches/',
    users_me_read: '/users/me/',
    users_pending_list: '/users/pending/',
    users_players_list: '/users/players/',
    users_profile_read: '/users/profile/',
    users_referees_list: '/users/referees/',
    users_registration_status_read: '/users/registration/status/',
    users_technical_supervisors_list: '/users/technical-supervisors/',
    users_test_auth_list: '/users/test-auth/',
    users_rejected_list: '/users/rejected/',
    contracts_available_coaches_list: '/contracts/available-coaches/',
    contracts_available_players_list: '/contracts/available-players/',
    contracts_board_coach_requests_list: '/contracts/board/coach-requests/',
    contracts_board_player_requests_list: '/contracts/board/player-requests/',
    contracts_city_board_coach_requests_list: '/contracts/city-board/coach-requests/',
    contracts_city_board_player_requests_list: '/contracts/city-board/player-requests/',
    contracts_city_board_requests_list: '/contracts/city-board/requests/',
    contracts_club_coach_requests_list: '/contracts/club/coach-requests/',
    contracts_club_player_requests_list: '/contracts/club/player-requests/',
    contracts_coach_my_requests_list: '/contracts/coach/my-requests/',
    contracts_player_my_requests_list: '/contracts/player/my-requests/',
    contracts_workflow_logs_read: '/contracts/workflow-logs/{request_id}/{request_type}/',
    core_arbitration_levels_list: '/core/arbitration-levels/', //سطوح داور
    core_blood_types_list: '/core/blood-types/',
    core_cities_list: '/core/cities/',
    core_coach_levels_list: '/core/coach-levels/', //برای دریافت لیست سطوح مدرک مربیگری
    core_countries_list: '/core/countries/',
    core_education_levels_list: '/core/education-levels/',
    core_gender_list: '/core/genders/',
    core_provinces_list: '/core/provinces/',
    core_age_ranges_list_list: '/core/age-ranges-list/',
    core_age_ranges_read: '/core/age-ranges/{id}/', //رده سنی
    core_city_board_contract_cost_read: '/core/city-board-contract-cost/', //هزینه شهرستان
    core_province_board_contract_cost_read: '/core/province-board-contract-cost/', //دریافت هزینه درخواست قرارداد هیئت استان
    core_venues_list_list: '/core/venues-list/', //دریافت لیست محل‌های برگزاری یا ایجاد محل برگزاری جدید
    core_venues_read: '/core/venues/{id}/', //دریافت جزئیات یک محل برگزاری
    core_registration_fees_list: '/core/registration-fees/',
    contracts_player_detail_read: '/contracts/player/detail/{id}/',
    contracts_coach_detail_read: '/contracts/coach/detail/{id}/',
    core_registration_fees_read: '/core/registration-fees/{id}/',
    core_coach_levels_read: '/core/coach-levels/{id}/',
    core_arbitration_levels_read: '/core/arbitration-levels/{id}/',
    tournament_list: '/tournament/',
    tournament_read: '/tournament/{id}/',
    match_list: '/match/',
    match_read: '/match/{id}/',
    core_age_ranges_list: '/core/age-ranges/',
    core_venues_list: '/core/venues/',
    payment_list: '/payment/',
    match_reports_list : '/match/reports/'
  },
  POST: {
    contracts_action_create: '/contracts/action/{request_id}/',
    users_board_simple_approval_create: '/users/board/simple-approval/',
    users_confirm_sms_create: '/users/confirm_sms/',
    users_login_create: '/users/login/',
    users_register_create: '/users/register/',
    users_token_refresh_create: '/users/token/refresh/',
    users_board_users_approve_create: '/users/board/users/{user_id}/approve/',
    users_board_users_reject_create: '/users/board/users/{user_id}/reject/',
    users_registration_restart_create: '/users/registration/restart/',
    contracts_board_coach_action_create: '/contracts/board/coach/{request_id}/action/',
    contracts_board_player_action_create: '/contracts/board/player/{request_id}/action/',
    contracts_city_board_coach_action_create: '/contracts/city-board/coach/{request_id}/action/',
    contracts_city_board_player_action_create: '/contracts/city-board/player/{request_id}/action/',
    contracts_coach_board_payment_create: '/contracts/coach/board-payment/{request_id}/',
    contracts_coach_city_payment_create: '/contracts/coach/city-payment/{request_id}/',
    contracts_coach_create_create: '/contracts/coach/create/',
    contracts_coach_respond_create: '/contracts/coach/respond/{request_id}/',
    contracts_player_board_payment_create: '/contracts/player/board-payment/{request_id}/',
    contracts_player_city_payment_create: '/contracts/player/city-payment/{request_id}/',
    contracts_player_create_create: '/contracts/player/create/',
    contracts_player_respond_create: '/contracts/player/respond/{request_id}/',
    core_age_ranges_create: '/core/age-ranges/',
    core_venues_create: '/core/venues/', //ایجاد محل برگزاری جدید
    core_registration_fees_create: '/core/registration-fees/',
    core_coach_levels_create: '/core/coach-levels/',
    core_arbitrationl_evels_create: '/core/arbitration-levels/',
    match_create: '/match/',
    tournament_create: '/tournament/',
    match_reports_create: '/match/reports/' 
  },
  PUT: {
    users_update: '/users/{id}/',
    users_approve_update: '/users/approve/{id}/',
    users_registration_data_update: '/users/registration/data/',
    users_reject_update: '/users/reject/{id}/',
    users_resubmit_update: '/users/resubmit/',
    core_age_ranges_update: '/core/age-ranges/{id}/',
    core_city_board_contract_cost_update: '/core/city-board-contract-cost/', //بروزرسانی هزینه هیت شهرستان
    core_city_board_contract_cost_partial_update: '/core/city-board-contract-cost/', //بروزرسانی هزینه جز هیت شهرستان
    core_province_board_contract_cost_update: '/core/province-board-contract-cost/', //بروزرسانی هزینه درخواست قرارداد هیئت استان
    core_venues_update: '/core/venues/{id}/', //به‌روزرسانی کامل محل برگزاری
    match_update: '/match/{id}/',
    tournament_update: '/tournament/{id}/',
    users_pay_registration_fee_update: '/users/pay-registration-fee/',
  },

  PATCH: {
    users_partial_update: '/users/{id}/',
    users_approve_partial_update: '/users/approve/{id}/',
    users_registration_data_partial_update: '/users/registration/data/',
    users_reject_partial_update: '/users/reject/{id}/',
    users_resubmit_partial_update: '/users/resubmit/',
    core_age_ranges_partial_update: '/core/age-ranges/{id}/', //
    core_province_board_contract_cost_partial_update: '/core/province-board-contract-cost/', //بروزرسانی جزئی هزینه درخواست قرارداد هیئت استان
    core_venues_partial_update: '/core/venues/{id}/', //به‌روزرسانی جزئی محل برگزاری
    core_registration_fees_partial_update: '/core/registration-fees/{id}/',
    core_coach_levels_update: '/core/coach-levels/{id}/',
    core_arbitration_levels_partial_update: '/core/arbitration-levels/{id}/',
    core_city_board_contract_cost_partial_update: '/core/city-board-contract-cost/',
    tournament_partial_update: '/tournament/{id}/',
  },
 
  DELETE: {
    core_age_ranges_delete: '/core/age-ranges/{id}/',
    core_venues_delete: '/core/venues/{id}/', //حذف محل برگزاری
    core_registration_fees_delete: '/core/registration-fees/{id}/',
    core_coach_levels_delete: '/core/coach-levels/{id}/',
    users_delete: '/users/{id}/',
    match_delete: '/match/{id}/',
    tournament_delete: '/tournament/{id}/',
    tournament_unregister_delete: '/tournament/{registration_id}/unregister/',
  },
};
