import apiService from '@/core/services';
import {ICreateBrands, IGetBrands} from '@/app/modules/brands/core/model/Brand.ts';

const BRAND_PREFIX = 'Brand';
export const GET_BRANDS = 'GetBrands';
export const CREATE_BRAND = 'InsertBrands';

export const apis = {
  brands: {
    getBrands: (data: IGetBrands) =>
      apiService.post(BRAND_PREFIX + GET_BRANDS, data),
    
    createBrand: (data: ICreateBrands[]) =>
      apiService.post(BRAND_PREFIX + CREATE_BRAND, data),
  }
};
