import apiService from '@/core/services';
import {IBrands, IGetBrands} from '@/app/modules/brands/core/model/brand.ts';

// ap api url
const AP_PREFIX = 'Device/';
export const GET_APS = 'GetAPs';
export const INSERT_AP = 'InsertAPs';
export const UPDATE_AP = 'UpdateAP';
export const DELETE_AP = (id: number) => `DeleteAPs?PkId=${id}`;


export const apis = {
  ap: {
    get: (data: IGetBrands) => {
      return apiService.post(AP_PREFIX + GET_APS, data);
    },
    
    create: (payload: IBrands) => {
      return apiService.post(AP_PREFIX + INSERT_AP, [payload]);
    },
    edit: (payload: IBrands) => {
      return apiService.put(AP_PREFIX + UPDATE_AP, payload);
    },
    delete: (id: number) => {
      return apiService.delete(AP_PREFIX + DELETE_AP(id));
    }
  }
};
