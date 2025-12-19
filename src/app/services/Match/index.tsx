import { mainAxiosInstance } from '../../configs/apiRequests/AxiosInstanses';
import { MatchCreateRequestType, MatchType, MatchUpdateRequestType } from '../../types/Match/Match.type';
import { EndPoints } from '../endPoints';

export const getMatchList = async (page: number, page_size: number) => {
  const response = await mainAxiosInstance.get(EndPoints.GET.match_list, { params: { page, page_size } });
  return response.data as MatchType[];
};

export const getMatchDetail = async (id: string) => {
  const response = await mainAxiosInstance.get(EndPoints.GET.match_read.replace('{id}', id));
  return response.data as MatchType;
};

export const createMatch = async (data: MatchCreateRequestType) => {
  const response = await mainAxiosInstance.post(EndPoints.POST.match_create, data);
  return response.data as MatchType;
};

export const updateMatch = async (id: string, data: MatchUpdateRequestType) => {
  const response = await mainAxiosInstance.put(EndPoints.PUT.match_update.replace('{id}', id), data);

  return response.data as MatchType;
};

export const deleteMatch = async (id: string) => {
  const response = await mainAxiosInstance.delete(EndPoints.DELETE.match_delete.replace('{id}', id));
  return response.data;
};

export const MatchServices = {
  getMatchList,
  getMatchDetail,
  createMatch,
  updateMatch,
  deleteMatch,
};
