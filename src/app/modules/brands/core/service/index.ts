import apiService from '@/core/services';
import {IBrands, IGetBrands} from '@/app/modules/brands/core/model';

const BRAND_PREFIX = 'Brand/';
export const GET_BRANDS = 'GetBrands';
export const INSERT_BRAND = 'InsertBrands';
export const UPDATE_BRAND = 'UpdateBrands';
export const DELETE_BRAND = (id: number) => `DeleteBrands?PkId=${id}`;
export const DOWNLOAD_BRANDS_EXCEL = 'GetBrandTemplateExcel';
export const UPLOAD_BRANDS_EXCEL = 'AcceptBrandExcel';

export const apis = {
  brands: {
    get: (data: IGetBrands) => {
      return apiService.post(BRAND_PREFIX + GET_BRANDS, data);
    },
    
    create: (payload: Omit<IBrands, 'createAt' | 'createdAt'>) => {
      return apiService.post(BRAND_PREFIX + INSERT_BRAND, [payload]);
    },
    edit: (payload: Omit<IBrands, 'createAt' | 'createdAt'>) => {
      return apiService.put(BRAND_PREFIX + UPDATE_BRAND, payload);
    },
    delete: (id: number) => {
      return apiService.delete(BRAND_PREFIX + DELETE_BRAND(id));
    },
    downloadFileExcel: () => {
      return apiService.get(BRAND_PREFIX + DOWNLOAD_BRANDS_EXCEL);
    },
    uploadFileExcel: (file: File) => {
      return apiService.post(BRAND_PREFIX + UPLOAD_BRANDS_EXCEL, file, {
        headers: {
          'Content-Type': 'multipart/form-data'
        }
      });
    }
  }
};
