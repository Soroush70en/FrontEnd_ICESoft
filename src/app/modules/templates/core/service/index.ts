import apiService from '@/core/services';
import {ITemplatePayload} from '@/app/modules/templates/core/model';

// brands api url
const TEMPLATE_PREFIX = 'Template/';
export const GET_TEMPLATES = 'GetTemplates';

export const apis = {
  template: {
    get: (data: ITemplatePayload) => {
      return apiService.post(TEMPLATE_PREFIX + GET_TEMPLATES, data);
    }
  }
};
