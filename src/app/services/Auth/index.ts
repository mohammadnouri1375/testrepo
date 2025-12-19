import { authAxiosInstance, mainAxiosInstance } from '../../configs/apiRequests/AxiosInstanses';
import {type LoginType } from '../../types/Auth/Login.type';
import { type RegisterType } from '../../types/Auth/Register.type';
import {  type ConfirmSmsType } from '../../types/Auth/ConfirmSms.type';
import { EndPoints } from '../endPoints';
import { RefreshTokenType } from '../../types/Auth/RefreshToken.type';


const login = async (data : LoginType)=>{
  const response = await authAxiosInstance.post(EndPoints.POST.users_login_create,data);
  return response;
}


const register = async (data : RegisterType)=>{
  const response = await authAxiosInstance.post(EndPoints.POST.users_register_create,data);
  return response;
}


const confirmSms = async (data : ConfirmSmsType)=>{
  const response = await authAxiosInstance.post(EndPoints.POST.users_confirm_sms_create,data);
  return response;
}

const getLoggedUser = async ()=>{
  const response = await mainAxiosInstance.get(EndPoints.GET.users_me_read);
  return response;
}

const updateTokenWithRefreshToken = async (data : RefreshTokenType)=>{
  const response = await mainAxiosInstance.post(EndPoints.POST.users_token_refresh_create,data);
  return response;
}

export const AuthServices = { login, register, confirmSms, getLoggedUser, updateTokenWithRefreshToken };


