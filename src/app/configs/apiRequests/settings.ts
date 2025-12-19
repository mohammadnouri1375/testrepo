import { toast } from 'react-hot-toast';
import baseUrls from './BaseUrls';
import ApiService from '../../services/ApiService';

export const requestsConstants = {
  baseUrl: baseUrls.main,
  timeout: 60000,
  retryCount: 3,
  staleTime: 0,
  gcTime: 30 * 60 * 1000,
};

export const getCommonHeaders = (isMultipart: boolean = false) => {
  const token = localStorage.getItem('token');
  return {
    'Content-Type': isMultipart ? 'multipart/form-data' : 'application/json',
    ...(token && { Authorization: `Bearer ${token}` }),
  };
};

export const handleError = async (error: any) => {
  const message = error?.response?.data?.message || 'خطایی رخ داده است';
  switch (error?.response?.status) {
    case 400:
      toast.error('درخواست نامعتبر است');
      break;
    case 401:
      const refreshToken = localStorage.getItem('refreshToken');
      if (refreshToken) {
        const response = await ApiService.AuthServices.updateTokenWithRefreshToken({ refresh: refreshToken });
        if (response.data.success === true) {
          localStorage.setItem('token', response.data.access);
          localStorage.setItem('refreshToken', response.data.refresh);
        } else {
          toast.error('لطفاً دوباره وارد شوید');
          localStorage.removeItem('token');
          localStorage.removeItem('refreshToken');
          localStorage.removeItem('LOGGED_USER');
          localStorage.removeItem('LOGGED_ROLE');
          window.location.href = '/auth/login';
          window.dispatchEvent(new CustomEvent('auth-error', { detail: { status: 401 } }));
        }
      } else {
        toast.error('لطفاً دوباره وارد شوید');
        window.dispatchEvent(new CustomEvent('auth-error', { detail: { status: 401 } }));
      }
      break;
    case 403:
      toast.error('شما دسترسی لازم را ندارید');
      break;
    case 404:
      toast.error('منبع مورد نظر یافت نشد');
      break;
    case 500:
      toast.error('خطای سرور. لطفاً بعداً تلاش کنید');
      break;
    default:
      toast.error(message.fa);
  }
  return Promise.reject(error);
};

export const handleSuccess = (data: any) => {

  if (data?.data?.message?.fa) {
    toast.success(data?.data?.message?.fa);
  } else if (data?.message?.fa) {
    toast.success(data?.message?.fa);
  } else if (data?.data?.data?.message?.en) {
    toast.success(data?.data?.data?.message?.en);
  } else {
    toast.success('عملیات با موفقیت انجام شد');
  }
    
};

