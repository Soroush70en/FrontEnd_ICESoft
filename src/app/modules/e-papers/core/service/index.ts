import apiService from '@/core/services';
import {IEPaper, IEPaperPayload} from '@/app/modules/e-papers/core/model';

export const apis = {
  ePapers: {
    get: (data: IEPaperPayload) => {
      return apiService.post('Device/GetEPapers', data);
    },
    
    create: (payload: IEPaper) => {
      return apiService.post('Device/InsertEPapers/', [payload]);
    },
    edit: (payload: IEPaper) => {
      return apiService.put('Device/UpdateEPaper', payload);
    },
    delete: (id: number) => {
      return apiService.delete(`Device/DeleteEPaper?PkId=${id}`);
    }
  }
};
