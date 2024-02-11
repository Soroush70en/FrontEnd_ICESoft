import apiService from '@/core/services';
import {IProductOption, IProductOptionPayload} from '@/app/modules/products/core/model/productOption.ts';
import {
  IProduct,
  IProductPayload,
  IUpdateFeatureProduct,
  IUpdateProductProfile
} from '@/app/modules/products/core/model/product.ts';

// products brand api url
const PRODUCT_PREFIX = 'Product/';

// product
export const GET_PRODUCTS = 'GetProducts';
export const INSERT_PRODUCT = 'InsertProducts';
export const UPDATE_PRODUCT_PROFILE = 'UpdateProductProfile';
export const UPDATE_PRODUCT_FEATURE = 'UpdateProductOptions';
export const DELETE_PRODUCT = (id: number) => `DeleteProducts?PkId=${id}`;
// product brands
export const GET_PRODUCT_BRAND = 'GetProductBrand';
export const INSERT_PRODUCT_BRAND = 'InsertProductBrands';
export const UPDATE_PRODUCT_BRAND = 'UpdateProductBrand';
export const DELETE_PRODUCT_BRAND = (id: number) => `DeleteProductBrand?PkId=${id}`;

// product types
export const GET_PRODUCT_TYPE = 'GetProductTypes';
export const INSERT_PRODUCT_TYPE = 'InsertProductTypes';
export const UPDATE_PRODUCT_TYPE = 'UpdateProductTypes';
export const DELETE_PRODUCT_TYPE = (id: number) => `DeleteProductType?PkId=${id}`;


export const apis = {
  products: {
    get: (data: IProductPayload) => {
      return apiService.post(PRODUCT_PREFIX + GET_PRODUCTS, data);
    },
    create: (payload: IProduct) => {
      return apiService.post(PRODUCT_PREFIX + INSERT_PRODUCT, [payload]);
    },
    edit: (payload: IUpdateProductProfile) => {
      return apiService.put(PRODUCT_PREFIX + UPDATE_PRODUCT_PROFILE, payload);
    },
    editFeature: (payload: IUpdateFeatureProduct) => {
      return apiService.put(PRODUCT_PREFIX + UPDATE_PRODUCT_FEATURE, payload);
    },
    delete: (id: number) => {
      return apiService.delete(PRODUCT_PREFIX + DELETE_PRODUCT(id));
    }
  },
  productBrand: {
    get: (data: IProductOptionPayload) => {
      return apiService.post(PRODUCT_PREFIX + GET_PRODUCT_BRAND, data);
    },
    
    create: (payload: IProductOption) => {
      return apiService.post(PRODUCT_PREFIX + INSERT_PRODUCT_BRAND, [payload]);
    },
    edit: (payload: IProductOption) => {
      return apiService.put(PRODUCT_PREFIX + UPDATE_PRODUCT_BRAND, payload);
    },
    delete: (id: number) => {
      return apiService.delete(PRODUCT_PREFIX + DELETE_PRODUCT_BRAND(id));
    }
  },
  productType: {
    get: (data: IProductOptionPayload) => {
      return apiService.post(PRODUCT_PREFIX + GET_PRODUCT_TYPE, data);
    },
    
    create: (payload: IProductOption) => {
      return apiService.post(PRODUCT_PREFIX + INSERT_PRODUCT_TYPE, [payload]);
    },
    edit: (payload: IProductOption) => {
      return apiService.put(PRODUCT_PREFIX + UPDATE_PRODUCT_TYPE, payload);
    },
    delete: (id: number) => {
      return apiService.delete(PRODUCT_PREFIX + DELETE_PRODUCT_TYPE(id));
    }
  }
};
