import apiService from '@/core/services';
import {IBrands} from '@/app/modules/brands/core/model/brand.ts';
import {IGetProductOption} from '@/app/modules/product/core/model/productOption.ts';

// products brand api url
const PRODUCT_PREFIX = 'Product/';
export const GET_PRODUCT_BRAND = 'GetProductBrand';
export const INSERT_PRODUCT_BRAND = 'InsertProductBrands';
export const UPDATE_PRODUCT_BRAND = 'UpdateProductBrand';
export const DELETE_PRODUCT_BRAND = (id: number) => `DeleteProductBrand?PkId=${id}`;
export const GET_PRODUCT_TYPE = 'GetProductTypes';
export const INSERT_PRODUCT_TYPE = 'InsertProductTypes';
export const UPDATE_PRODUCT_TYPE = 'UpdateProductTypes';
export const DELETE_PRODUCT_TYPE = (id: number) => `DeleteProductType?PkId=${id}`;


export const apis = {
  productBrand: {
    get: (data: IGetProductOption) => {
      return apiService.post(PRODUCT_PREFIX + GET_PRODUCT_BRAND, data);
    },
    
    create: (payload: IBrands) => {
      return apiService.post(PRODUCT_PREFIX + INSERT_PRODUCT_BRAND, [payload]);
    },
    edit: (payload: IBrands) => {
      return apiService.put(PRODUCT_PREFIX + UPDATE_PRODUCT_BRAND, payload);
    },
    delete: (id: number) => {
      return apiService.delete(PRODUCT_PREFIX + DELETE_PRODUCT_BRAND(id));
    }
  },
  productType: {
    get: (data: IGetProductOption) => {
      return apiService.post(PRODUCT_PREFIX + GET_PRODUCT_TYPE, data);
    },
    
    create: (payload: IBrands) => {
      return apiService.post(PRODUCT_PREFIX + INSERT_PRODUCT_TYPE, [payload]);
    },
    edit: (payload: IBrands) => {
      return apiService.put(PRODUCT_PREFIX + UPDATE_PRODUCT_TYPE, payload);
    },
    delete: (id: number) => {
      return apiService.delete(PRODUCT_PREFIX + DELETE_PRODUCT_TYPE(id));
    }
  }
};
