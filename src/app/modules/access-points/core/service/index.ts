import apiService from '@/core/services';
import {IApPayload, IAP} from '@/app/modules/access-points/core/model';

export const apis = {
  ap: {
    get: (data: IApPayload) => {
      return apiService.post('Device/GetAPs', data);
    },
    
    create: (payload: IAP) => {
      return apiService.post('Device/InsertAPs', [payload]);
    },
    edit: (payload: IAP) => {
      return apiService.put('Device/UpdateAP', payload);
    },
    delete: (id: number) => {
      return apiService.delete(`Device/DeleteAPs?PkId=${id}`);
    }
  }
};
