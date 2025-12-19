import { mainAxiosInstance } from '../../configs/apiRequests/AxiosInstanses';
import {
  ArbitrationLevelType,
  BloodTypeType,
  CityBoardContractCostType,
  CityType,
  CoachLevelType,
  CountryType,
  AddRangeRequestType,
  VenuesType,
  RangesType,
  PatchRangeType,
  DeleteRangeType,
  AddVenuesrequestType,
  UseGetVenuesDeatil,
  PatchVenuesType,
  DeleteVenuesType,
  RegistrationType,
  DeleteRegistrationType,
  AddRegistrationRequestType,
  PatchRegistrationType,
  AddCoachLevelrequestType,
  PatchCoachLevelType,
  ArbitrationLevelrequestType,
  PatchArbitrationLevelType,
  PatchCityBoardContractCostType,
  ProvinceBoardContractCostType,
  PatchProvinceBoardContractCostType,
} from '../../types/Core/Core.type';
import { EducationLevelType } from '../../types/Core/Core.type';
import { GenderType } from '../../types/Core/Core.type';
import { ProvinceType } from '../../types/Core/Core.type';
import { EndPoints } from '../endPoints';

export const getBloodTypes = async (search: string, ordering: string) => {
  const response = await mainAxiosInstance.get(EndPoints.GET.core_blood_types_list, { params: { search, ordering } });
  return response.data as BloodTypeType[];
};

export const getCities = async (search: string, ordering: string, province: string, province__code: string, province__id: string) => {
  const response = await mainAxiosInstance.get(EndPoints.GET.core_cities_list, {
    params: { search, ordering, province, province__code, province__id },
  });
  return response.data as CityType[];
};

export const getCountries = async (search: string, ordering: string) => {
  const response = await mainAxiosInstance.get(EndPoints.GET.core_countries_list, { params: { search, ordering } });
  return response.data as CountryType[];
};

export const getEducationLevels = async (search: string, ordering: string) => {
  const response = await mainAxiosInstance.get(EndPoints.GET.core_education_levels_list, { params: { search, ordering } });
  return response.data as EducationLevelType[];
};

export const getGenders = async (search: string, ordering: string) => {
  const response = await mainAxiosInstance.get(EndPoints.GET.core_gender_list, { params: { search, ordering } });
  return response.data as GenderType[];
};

export const getProvinces = async (search: string, ordering: string) => {
  const response = await mainAxiosInstance.get(EndPoints.GET.core_provinces_list, { params: { search, ordering } });
  return response.data as ProvinceType[];
};
//RANGE
export const getRanges = async (search: string, ordering: string) => {
  const response = await mainAxiosInstance.get(EndPoints.GET.core_age_ranges_list_list, { params: { search, ordering } });
  return response.data as RangesType[];
};
export const addRanges = async (data: AddRangeRequestType) => {
  const response = await mainAxiosInstance.post(EndPoints.POST.core_age_ranges_create, data);
  return response.data as AddRangeRequestType[];
};

export const updateRanges = async (data: PatchRangeType) => {
  const response = await mainAxiosInstance.put(EndPoints.PATCH.core_age_ranges_partial_update.replace('{id}', data.id), data.body);
  return response.data as PatchRangeType[];
};

const getRangesDetail = async (requestId: number) => {
  const response = await mainAxiosInstance.get(EndPoints.GET.core_age_ranges_read.replace('{id}', requestId.toString()));
  return response.data as RangesType;
};
const getRangesDelete = async (requestId: number) => {
  const response = await mainAxiosInstance.delete(EndPoints.DELETE.core_age_ranges_delete.replace('{id}', requestId.toString()));
  return response.data as DeleteRangeType[];
};

export const getVenues = async (search: string, ordering: string) => {
  const response = await mainAxiosInstance.get(EndPoints.GET.core_venues_list_list, { params: { search, ordering } });
  return response.data as VenuesType[];
};
export const addVenues = async (data: AddVenuesrequestType) => {
  const response = await mainAxiosInstance.post(EndPoints.POST.core_venues_create, data);
  return response.data as AddVenuesrequestType[];
};
const getVenuesDetail = async (requestId: number) => {
  const response = await mainAxiosInstance.get(EndPoints.GET.core_venues_read.replace('{id}', requestId.toString()));
  return response.data as UseGetVenuesDeatil;
};
export const updateVenue = async (data: PatchVenuesType) => {
  const response = await mainAxiosInstance.put(EndPoints.PATCH.core_venues_partial_update.replace('{id}', data.id), data.body);
  return response.data as PatchVenuesType[];
};
const getVenueDelete = async (requestId: number) => {
  const response = await mainAxiosInstance.delete(EndPoints.DELETE.core_venues_delete.replace('{id}', requestId.toString()));
  return response.data as DeleteVenuesType[];
};
export const getRegistration = async (search: string, ordering: string) => {
  const response = await mainAxiosInstance.get(EndPoints.GET.core_registration_fees_list, { params: { search, ordering } });
  return response.data as RegistrationType[];
};

const getRegistrationDelete = async (requestId: number) => {
  const response = await mainAxiosInstance.delete(EndPoints.DELETE.core_registration_fees_delete.replace('{id}', requestId.toString()));
  return response.data as DeleteRegistrationType[];
};
export const addRegistration = async (data: AddRegistrationRequestType) => {
  const response = await mainAxiosInstance.post(EndPoints.POST.core_registration_fees_create, data);
  return response.data as AddRegistrationRequestType[];
};
export const updateRegistration = async (data: PatchRegistrationType) => {
  const response = await mainAxiosInstance.put(EndPoints.PATCH.core_registration_fees_partial_update.replace('{id}', data.id), data.body);
  return response.data as PatchRegistrationType[];
};
const getRegistrationDetail = async (requestId: number) => {
  const response = await mainAxiosInstance.get(EndPoints.GET.core_registration_fees_read.replace('{id}', requestId.toString()));
  return response.data as RegistrationType;
};

export const getCoachLevels = async (search: string, ordering: string) => {
  const response = await mainAxiosInstance.get(EndPoints.GET.core_coach_levels_list, { params: { search, ordering } });
  return response.data as CoachLevelType[];
};
export const addCoachLevel = async (data: AddCoachLevelrequestType) => {
  const response = await mainAxiosInstance.post(EndPoints.POST.core_coach_levels_create, data);
  return response.data as AddCoachLevelrequestType[];
};
export const updateCoachLevel = async (data: PatchCoachLevelType) => {
  const response = await mainAxiosInstance.put(EndPoints.PATCH.core_coach_levels_update.replace('{id}', data.id), data.body);
  return response.data as PatchCoachLevelType[];
};
const getCoachLevelDetail = async (requestId: number) => {
  const response = await mainAxiosInstance.get(EndPoints.GET.core_coach_levels_read.replace('{id}', requestId.toString()));
  return response.data as CoachLevelType;
};
const getCoachLevelDelete = async (requestId: number) => {
  const response = await mainAxiosInstance.delete(EndPoints.DELETE.core_coach_levels_delete.replace('{id}', requestId.toString()));
  return response.data as CoachLevelType[];
};
export const getRefereeingCertificationLevel = async (search: string, ordering: string) => {
  const response = await mainAxiosInstance.get(EndPoints.GET.core_coach_levels_list, { params: { search, ordering } });
  return response.data as CoachLevelType[];
};

export const getCityBoardContractCost = async (search: string, ordering: string) => {
  const response = await mainAxiosInstance.get(EndPoints.GET.core_city_board_contract_cost_read, { params: { search, ordering } });
  return [response.data] as CityBoardContractCostType[];
};
// export const updateCityBoardContractCost = async (data: PatchCityBoardContractCostType) => {
//   const response = await mainAxiosInstance.put(EndPoints.PATCH.core_city_board_contract_cost_partial_update.replace('{id}', data.id), data.body);
//   return response.data as PatchCityBoardContractCostType[];
// };
export const updateCityBoardContractCost = async (data: PatchCityBoardContractCostType) => {
  const response = await mainAxiosInstance.put(EndPoints.PATCH.core_city_board_contract_cost_partial_update, data);
  return response.data as PatchArbitrationLevelType[];
};
export const getProvinceBoardContractCost = async (search: string, ordering: string) => {
  const response = await mainAxiosInstance.get(EndPoints.GET.core_province_board_contract_cost_read, { params: { search, ordering } });
  return [response.data] as ProvinceBoardContractCostType[];
};
export const updateProvinceBoardContractCost = async (data: PatchProvinceBoardContractCostType) => {
  const response = await mainAxiosInstance.put(EndPoints.PATCH.core_province_board_contract_cost_partial_update, data);
  return response.data as PatchProvinceBoardContractCostType[];
};

export const getArbitrationLevels = async (search: string, ordering: string) => {
  const response = await mainAxiosInstance.get(EndPoints.GET.core_arbitration_levels_list, { params: { search, ordering } });
  return response.data as ArbitrationLevelType[];
};

export const addArbitrationLevels = async (data: ArbitrationLevelrequestType) => {
  const response = await mainAxiosInstance.post(EndPoints.POST.core_arbitrationl_evels_create, data);
  return response.data as ArbitrationLevelrequestType[];
};
export const updateArbitrationLevels = async (data: PatchArbitrationLevelType) => {
  const response = await mainAxiosInstance.put(EndPoints.PATCH.core_arbitration_levels_partial_update.replace('{id}', data.id), data.body);
  return response.data as PatchArbitrationLevelType[];
};
const getArbitrationLevelsDetail = async (requestId: number) => {
  const response = await mainAxiosInstance.get(EndPoints.GET.core_arbitration_levels_read.replace('{id}', requestId.toString()));
  return response.data as ArbitrationLevelType;
};

export const CoreServices = {
  getArbitrationLevels,
  getBloodTypes,
  getCities,
  getCoachLevels,
  getCountries,
  getEducationLevels,
  getGenders,
  getProvinces,
  getRanges,
  getVenues,
  addRanges,
  getRangesDetail,
  getRangesDelete,
  updateRanges,
  addVenues,
  getVenuesDetail,
  updateVenue,
  getVenueDelete,
  getRegistration,
  getRegistrationDelete,
  addRegistration,
  updateRegistration,
  getRegistrationDetail,
  addCoachLevel,
  updateCoachLevel,
  getCoachLevelDetail,
  getCoachLevelDelete,
  getCityBoardContractCost,
  addArbitrationLevels,
  updateArbitrationLevels,
  getArbitrationLevelsDetail,
  updateCityBoardContractCost,
  getProvinceBoardContractCost,
  updateProvinceBoardContractCost,
};