import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import ApiService from '../ApiService';
import { queryKeys } from '../QueryKeys';
import { PlayerServices } from '../Player';
import {
  AddCoachLevelrequestType,
  AddRangeRequestType,
  AddRegistrationRequestType,
  AddVenuesrequestType,
  ArbitrationLevelrequestType,
  PatchArbitrationLevelType,
  PatchCityBoardContractCostType,
  PatchCoachLevelType,
  PatchProvinceBoardContractCostType,
  PatchRangeType,
  PatchRegistrationType,
  PatchVenuesType,
  RangesType,
} from '../../types/Core/Core.type';
import { queryClient } from '../../configs/apiRequests/ReactQuery';

export const useGetCoachLevels = (search: string = '', ordering: string = '') => {
  return useQuery({
    queryKey: [queryKeys.Core.CoachLevels, search, ordering],
    queryFn: async () => await ApiService.CoreServices.getCoachLevels(search, ordering),
  });
};

export const useAddCoachLevel = () => {
  return useMutation({
    mutationKey: [queryKeys.Core.CoachingLevelList],
    mutationFn: async (data: AddCoachLevelrequestType) => await ApiService.CoreServices.addCoachLevel(data),
  });
};
export const useUpdateCoachLevel = () => {
  return useMutation({
    mutationKey: [queryKeys.Core.CoachingLevelUpdate],
    mutationFn: async (data: PatchCoachLevelType) => await ApiService.CoreServices.updateCoachLevel(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [queryKeys.Core.CoachingLevelList] });
    },
  });
};
export const useCoachLevelDelete = () => {
  return useMutation({
    mutationKey: [queryKeys.Core.CoachingLevelList],
    mutationFn: async (requestId: number) => await ApiService.CoreServices.getCoachLevelDelete(requestId),
  });
};
export const useGetCoachLevelDetail = (requestId: number) => {
  return useQuery({
    queryKey: [queryKeys.Core.CoachingLevelDetail],
    queryFn: async () => await ApiService.CoreServices.getCoachLevelDetail(requestId),
    enabled: !!requestId,
  });
};

export const useGetRefereeingCertificationLevel = (search: string = '', ordering: string = '') => {
  return useQuery({
    queryKey: [queryKeys.Core.ArbitrationLevelsList, search, ordering],
    queryFn: async () => await ApiService.CoreServices.getCoachLevels(search, ordering),
  });
};
export const useaddArbitrationLevels = () => {
  return useMutation({
    mutationKey: [queryKeys.Core.ArbitrationLevelsList],
    mutationFn: async (data: ArbitrationLevelrequestType) => await ApiService.CoreServices.addArbitrationLevels(data),
  });
};
export const useUpdateArbitrationLevels = () => {
  return useMutation({
    mutationKey: [queryKeys.Core.ArbitrationLevelUpdate],
    mutationFn: async (data: PatchArbitrationLevelType) => await ApiService.CoreServices.updateArbitrationLevels(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [queryKeys.Core.ArbitrationLevelsList] });
    },
  });
};
export const useGetArbitrationLevelsDetail = (requestId: number) => {
  return useQuery({
    queryKey: [queryKeys.Core.ArbitrationLevellDetail],
    queryFn: async () => await ApiService.CoreServices.getArbitrationLevelsDetail(requestId),
    enabled: !!requestId,
  });
};

export const useGetCityBoardContractCost = (search: string = '', ordering: string = '') => {
  return useQuery({
    queryKey: [queryKeys.Core.CityBoardContractCostList, search, ordering],
    queryFn: async () => await ApiService.CoreServices.getCityBoardContractCost(search, ordering),
  });
};
export const useUpdateCityBoardContractCost = () => {
  return useMutation({
    mutationKey: [queryKeys.Core.CityBoardContractCostListUpdate],
    mutationFn: async (data: PatchCityBoardContractCostType) => await ApiService.CoreServices.updateCityBoardContractCost(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [queryKeys.Core.CityBoardContractCostList] });
    },
  });
};
export const useGetProvinceBoardContractCost = (search: string = '', ordering: string = '') => {
  return useQuery({
    queryKey: [queryKeys.Core.ProvinceBoardContractCost, search, ordering],
    queryFn: async () => await ApiService.CoreServices.getProvinceBoardContractCost(search, ordering),
  });
};
export const useUpdateProvinceBoardContractCost = () => {
  return useMutation({
    mutationKey: [queryKeys.Core.ProvinceBoardContractCostUpdate],
    mutationFn: async (data: PatchProvinceBoardContractCostType) => await ApiService.CoreServices.updateProvinceBoardContractCost(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [queryKeys.Core.ProvinceBoardContractCost] });
    },
  });
};

//USEGETRANG
export const useGetRanges = (search: string = '', ordering: string = '') => {
  return useQuery({
    queryKey: [queryKeys.Core.RangesList, search, ordering],
    queryFn: async () => await ApiService.CoreServices.getRanges(search, ordering),
  });
};

export const useAddRanges = () => {
  return useMutation({
    mutationKey: [queryKeys.Core.RangesList],
    mutationFn: async (data: AddRangeRequestType) => await ApiService.CoreServices.addRanges(data),
  });
};

export const useUpdateRanges = () => {
  return useMutation({
    mutationKey: [queryKeys.Core.RangesUpdate],
    mutationFn: async (data: PatchRangeType) => await ApiService.CoreServices.updateRanges(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [queryKeys.Core.RangesList] });
    },
  });
};
export const useGetRangesDetail = (requestId: number) => {
  return useQuery({
    queryKey: [queryKeys.Core.RangesDeatil],
    queryFn: async () => await ApiService.CoreServices.getRangesDetail(requestId),
    enabled: !!requestId,
  });
};

export const useRangesDelete = () => {
  return useMutation({
    mutationKey: [queryKeys.Core.RangesList],
    mutationFn: async (requestId: number) => await ApiService.CoreServices.getRangesDelete(requestId),
  });
};
//USEVENUES
export const UseGetVenues = (search: string = '', ordering: string = '') => {
  return useQuery({
    queryKey: [queryKeys.Core.VenuesList, search, ordering],
    queryFn: async () => await ApiService.CoreServices.getVenues(search, ordering),
  });
};
export const useAddVenues = () => {
  return useMutation({
    mutationKey: [queryKeys.Core.VenuesList],
    mutationFn: async (data: AddVenuesrequestType) => await ApiService.CoreServices.addVenues(data),
  });
};
export const useGetVenuesDetail = (requestId: number) => {
  return useQuery({
    queryKey: [queryKeys.Core.VenuesDeatil],
    queryFn: async () => await ApiService.CoreServices.getVenuesDetail(requestId),
    enabled: !!requestId,
  });
};
export const useUpdateVenues = () => {
  return useMutation({
    mutationKey: [queryKeys.Core.VenuesUpdate],
    mutationFn: async (data: PatchVenuesType) => await ApiService.CoreServices.updateVenue(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [queryKeys.Core.VenuesList] });
    },
  });
};

export const useVenueDelete = () => {
  return useMutation({
    mutationKey: [queryKeys.Core.RangesList],
    mutationFn: async (requestId: number) => await ApiService.CoreServices.getVenueDelete(requestId),
  });
};
export const UseGetRegistration = (search: string = '', ordering: string = '') => {
  return useQuery({
    queryKey: [queryKeys.Core.RegistrationList, search, ordering],
    queryFn: async () => await ApiService.CoreServices.getRegistration(search, ordering),
  });
};
export const useRegistrationDelete = () => {
  return useMutation({
    mutationKey: [queryKeys.Core.RegistrationList],
    mutationFn: async (requestId: number) => await ApiService.CoreServices.getRegistrationDelete(requestId),
  });
};
export const useAddRegistration = () => {
  return useMutation({
    mutationKey: [queryKeys.Core.RegistrationList],
    mutationFn: async (data: AddRegistrationRequestType) => await ApiService.CoreServices.addRegistration(data),
  });
};
export const useUpdateRegistrstion = () => {
  return useMutation({
    mutationKey: [queryKeys.Core.RegistrationUpdate],
    mutationFn: async (data: PatchRegistrationType) => await ApiService.CoreServices.updateRegistration(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [queryKeys.Core.RegistrationList] });
    },
  });
};
export const useGetRegistrationDetail = (requestId: number) => {
  return useQuery({
    queryKey: [queryKeys.Core.RegistrationDeatil],
    queryFn: async () => await ApiService.CoreServices.getRegistrationDetail(requestId),
    enabled: !!requestId,
  });
};

export const useGetArbitrationLevels = (search: string = '', ordering: string = '') => {
  return useQuery({
    queryKey: [queryKeys.Core.ArbitrationLevels, search, ordering],
    queryFn: async () => await ApiService.CoreServices.getArbitrationLevels(search, ordering),
  });
};

export const useGetBloodTypes = (search: string = '', ordering: string = '') => {
  return useQuery({
    queryKey: [queryKeys.Core.BloodTypes, search, ordering],
    queryFn: async () => await ApiService.CoreServices.getBloodTypes(search, ordering),
  });
};

export const useGetCities = (
  search: string = '',
  ordering: string = '',
  province: string = '',
  province__code: string = '',
  province__id: string = '',
) => {
  return useQuery({
    queryKey: [queryKeys.Core.Cities, province, province__code, province__id, search, ordering],
    queryFn: async () => await ApiService.CoreServices.getCities(search, ordering, province, province__code, province__id),
    enabled: !!province || !!province__code || !!province__id,
  });
};

export const useGetCountries = (search: string = '', ordering: string = '') => {
  return useQuery({
    queryKey: [queryKeys.Core.Countries, search, ordering],
    queryFn: async () => await ApiService.CoreServices.getCountries(search, ordering),
  });
};

export const useGetEducationLevels = (search: string = '', ordering: string = '') => {
  return useQuery({
    queryKey: [queryKeys.Core.EducationLevels, search, ordering],
    queryFn: async () => await ApiService.CoreServices.getEducationLevels(search, ordering),
  });
};

export const useGetGenders = (search: string = '', ordering: string = '') => {
  return useQuery({
    queryKey: [queryKeys.Core.Genders, search, ordering],
    queryFn: async () => await ApiService.CoreServices.getGenders(search, ordering),
  });
};

export const useGetProvinces = (search: string = '', ordering: string = '') => {
  return useQuery({
    queryKey: [queryKeys.Core.Provinces, search, ordering],
    queryFn: async () => await ApiService.CoreServices.getProvinces(search, ordering),
  });
};