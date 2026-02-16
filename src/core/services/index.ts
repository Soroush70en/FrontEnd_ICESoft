import axios, {AxiosError} from 'axios';
import {toast} from 'react-toastify';
import {accessToken, userKey} from '@/core/context/UserContext.tsx';

// export const baseUrl = 'https://panel.sayagrp.com/api'
export const baseUrl = 'http://2.180.30.46:5020/'

const apiService = axios.create({
  baseURL: baseUrl, // api base_url
  timeout: 120000 // request timeout,
});

apiService.interceptors.request.use(
  req => {
    req.headers['Authorization'] = 'Bearer ' + localStorage.getItem('accessToken');
    return req;
  }
);

apiService.interceptors.response.use(
  (response) =>
  {
    return response;
  },
  (error) =>
  {
    catcherServerApi(error);
  }
);
export const catcherServerApi = (error: unknown) =>
{
  
  if (error instanceof AxiosError)
  {
    switch (error.response?.status || error.status)
    {
      case 401:
        localStorage.removeItem(userKey);
        localStorage.removeItem(accessToken);
        return window.location.href = 'login';
      case 403:
      case 400:
      case 404:
      case 429:
      case 500:
      {
        if (error.response?.data?.message) {
          return toast.error(error.response.data.message);
        }
        break;
      }
    }
  } else return 'خطای داخلی برنامه';
};
export default apiService;
