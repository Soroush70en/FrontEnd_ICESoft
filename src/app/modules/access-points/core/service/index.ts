import apiService from '@/core/services';
import {IApPayload, IAP} from '@/app/modules/access-points/core/model';

// ap api url
const AP_PREFIX = 'Device/';
export const GET_APS = 'GetAPs';
export const INSERT_AP = 'InsertAPs';
export const UPDATE_AP = 'UpdateAP';
export const DELETE_AP = (id: number) => `DeleteAPs?PkId=${id}`;


export const apis = {
  ap: {
    get: (data: IApPayload) => {
      return apiService.post(AP_PREFIX + GET_APS, data);
    },
    
    create: (payload: IAP) => {
      return apiService.post(AP_PREFIX + INSERT_AP, [payload]);
    },
    edit: (payload: IAP) => {
      return apiService.put(AP_PREFIX + UPDATE_AP, payload);
    },
    delete: (id: number) => {
      return apiService.delete(AP_PREFIX + DELETE_AP(id));
    }
  }
};
