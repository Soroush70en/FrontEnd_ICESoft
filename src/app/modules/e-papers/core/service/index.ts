import apiService from '@/core/services';
import {IEPaper, IEPaperPayload} from '@/app/modules/e-papers/core/model';

// brands api url
const E_PAPER_PREFIX = 'Device/';
export const GET_E_PAPERS = 'GetEPapers';
export const INSERT_E_PAPER = 'InsertEPapers';
export const UPDATE_E_PAPER = 'UpdateEPaper';
export const DELETE_E_PAPER = (id: number) => `DeleteEPaper?PkId=${id}`;

export const apis = {
  ePapers: {
    get: (data: IEPaperPayload) => {
      return apiService.post(E_PAPER_PREFIX + GET_E_PAPERS, data);
    },
    
    create: (payload: IEPaper) => {
      return apiService.post(E_PAPER_PREFIX + INSERT_E_PAPER, [payload]);
    },
    edit: (payload: IEPaper) => {
      return apiService.put(E_PAPER_PREFIX + UPDATE_E_PAPER, payload);
    },
    delete: (id: number) => {
      return apiService.delete(E_PAPER_PREFIX + DELETE_E_PAPER(id));
    }
  }
};
