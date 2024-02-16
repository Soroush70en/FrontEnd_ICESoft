import apiService from '@/core/services';
import {IShop} from '@/app/modules/brands/core/model/shop.ts';
import {ILogin, ISelectRole} from '@/app/modules/auth/core/model';

export const apis = {
  auth: {
    login: (payload: ILogin) => {
      return apiService.post('OAuth/Login', payload);
    },
    getDataRole: (payload: ISelectRole) => {
      return apiService.post('OAuth/SelectRole', payload);
    },
    register: (payload: IShop) => {
      return apiService.post('OAuth/SignUp', payload);
    }
  }
};
