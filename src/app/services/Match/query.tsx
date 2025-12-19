import { useMutation, useQuery } from '@tanstack/react-query';
import ApiService from '../ApiService';
import { queryKeys } from '../QueryKeys';
import { queryClient } from '../../configs/apiRequests/ReactQuery';
import { MatchCreateRequestType, MatchUpdateRequestType } from '../../types/Match/Match.type';

export const useGetMatchList = (page: number, page_size: number) => {
  return useQuery({
    queryKey: [queryKeys.Match.MatchList, page, page_size],
    queryFn: async () => await ApiService.MatchServices.getMatchList(page, page_size),
  });
};

export const useGetMatchDetail = (id: string) => {
  return useQuery({
    queryKey: [queryKeys.Match.MatchDetail, id],
    queryFn: async () => await ApiService.MatchServices.getMatchDetail(id),
  });
};

export const useCreateMatch = () => {
  return useMutation({
    mutationKey: [queryKeys.Match.CreateMatch],
    mutationFn: async (data: MatchCreateRequestType) => await ApiService.MatchServices.createMatch(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [queryKeys.Match.MatchList] });
    },
  });
};

export const useUpdateMatch = () => {
  return useMutation({
    mutationKey: [queryKeys.Match.UpdateMatch],
    mutationFn: async ({ id, data }: { id: string; data: MatchUpdateRequestType }) => await ApiService.MatchServices.updateMatch(id, data),
    onSuccess: ({ id }) => {
      queryClient.invalidateQueries({ queryKey: [queryKeys.Match.MatchList] });
      queryClient.invalidateQueries({ queryKey: [queryKeys.Match.MatchDetail, id] });
    },
  });
};

export const useDeleteMatch = () => {
  return useMutation({
    mutationKey: [queryKeys.Match.DeleteMatch],
    mutationFn: async (id: string) => await ApiService.MatchServices.deleteMatch(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [queryKeys.Match.MatchList] });
    },
  });
};
