import apiService from '@/core/services';
import {ITemplatePayload} from '@/app/modules/templates/core/model';

export const apis = {
  template: {
    get: (data: ITemplatePayload) => {
      return apiService.post('Template/GetTemplates', data);
    }
  }
};
