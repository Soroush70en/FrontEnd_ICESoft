import apiService from '@/core/services';
import {IBrand, IBrandPayload} from '@/app/modules/brands/core/model/brand.ts';
import {IShopPayload, IShop} from '@/app/modules/brands/core/model/shop.ts';

// brands api url
const BRAND_PREFIX = 'Brand/';
export const GET_BRANDS = 'GetBrands';
export const INSERT_BRAND = 'InsertBrands';
export const UPDATE_BRAND = 'UpdateBrands';
export const DELETE_BRAND = (id: number) => `DeleteBrands?PkId=${id}`;
export const DOWNLOAD_BRANDS_EXCEL = 'GetBrandTemplateExcel';
export const UPLOAD_BRANDS_EXCEL = 'AcceptBrandExcel';

// shops api url
export const GET_SHOPS = 'GetShops';
export const INSERT_SHOP = 'InsertShops';
export const UPDATE_SHOP = 'UpdateShops';
export const DELETE_SHOP = (id: number) => `DeleteShops?PkId=${id}`;
export const DOWNLOAD_SHOPS_EXCEL = 'GetBrandTemplateExcel';
export const UPLOAD_SHOPS_EXCEL = 'AcceptBrandExcel';

export const apis = {
  brands: {
    get: (data: IBrandPayload) => {
      return apiService.post(BRAND_PREFIX + GET_BRANDS, data);
    },
    
    create: (payload: IBrand) => {
      return apiService.post(BRAND_PREFIX + INSERT_BRAND, [payload]);
    },
    edit: (payload: IBrand) => {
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
  },
  shops: {
    get: (data: IShopPayload) => {
      return apiService.post(BRAND_PREFIX + GET_SHOPS, data);
    },
    
    create: (payload: IShop) => {
      return apiService.post(BRAND_PREFIX + INSERT_SHOP, [payload]);
    },
    edit: (payload: IShop) => {
      return apiService.put(BRAND_PREFIX + UPDATE_SHOP, payload);
    },
    delete: (id: number) => {
      return apiService.delete(BRAND_PREFIX + DELETE_SHOP(id));
    },
    downloadFileExcel: () => {
      return apiService.get(BRAND_PREFIX + DOWNLOAD_SHOPS_EXCEL);
    },
    uploadFileExcel: (file: File) => {
      return apiService.post(BRAND_PREFIX + UPLOAD_SHOPS_EXCEL, file, {
        headers: {
          'Content-Type': 'multipart/form-data'
        }
      });
    }
  }
};
