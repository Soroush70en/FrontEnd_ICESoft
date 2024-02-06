import apiService from '@/core/services';
import {IShop} from '@/app/modules/brands/core/model/shop.ts';

// brands api url
const AUTH_PREFIX = 'OAuth/';

// shops api url
export const LOGIN = 'Login';
export const REGISTER = 'SignUp';

export const apis = {
  auth: {
    login: (payload: IShop) => {
      return apiService.post(AUTH_PREFIX + LOGIN, payload);
    },
    
    register: (payload: IShop) => {
      return apiService.post(AUTH_PREFIX + REGISTER, payload);
    }
  }
};
