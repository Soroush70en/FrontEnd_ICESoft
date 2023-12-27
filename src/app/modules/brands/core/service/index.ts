import apiService from '@/core/services';
import {IBrands, IGetBrands} from '@/app/modules/brands/core/model';

const BRAND_PREFIX = 'Brand/';
export const GET_BRANDS = 'GetBrands';
export const INSERT_BRAND = 'InsertBrands';
export const UPDATE_BRAND = 'UpdateBrands';
export const DELETE_BRAND = (id: number) => `DeleteBrands?PkId=${id}`;

export const apis = {
  brands: {
    getBrands: (data: IGetBrands) => {
      return apiService.post(BRAND_PREFIX + GET_BRANDS, data);
    },
    
    createBrand: (payload: Omit<IBrands, 'createAt' | 'createdAt'>) => {
      return apiService.post(BRAND_PREFIX + INSERT_BRAND, [payload]);
    },
    editBrand: (payload: Omit<IBrands, 'createAt' | 'createdAt'>) => {
      return apiService.put(BRAND_PREFIX + UPDATE_BRAND, payload);
    },
    deleteBrand: (id: number) => {
      return apiService.delete(BRAND_PREFIX + DELETE_BRAND(id));
    }
  }
};
