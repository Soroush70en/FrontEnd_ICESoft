import apiService from '@/core/services';
import {IShop} from '@/app/modules/brands/core/model/shop.ts';
import {ILogin, ISelectRole} from '@/app/modules/auth/core/model';

// brands api url
const AUTH_PREFIX = 'OAuth/';

// shops api url
export const LOGIN = 'Login';
export const SELECT_ROLE = 'SelectRole';
export const REGISTER = 'SignUp';

export const apis = {
  auth: {
    login: (payload: ILogin) => {
      return apiService.post(AUTH_PREFIX + LOGIN, payload);
    },
    getDataRole: (payload: ISelectRole) => {
      return apiService.post(AUTH_PREFIX + SELECT_ROLE, payload);
    },
    register: (payload: IShop) => {
      return apiService.post(AUTH_PREFIX + REGISTER, payload);
    }
  }
};
