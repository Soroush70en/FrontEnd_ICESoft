import apiService from '@/core/services';
import {IShops, IGetShops} from '@/app/modules/shops/core/model';

const BRAND_PREFIX = 'Brand/';
export const GET_SHOPS = 'GetShops';
export const INSERT_SHOP = 'InsertShops';
export const UPDATE_SHOP = 'UpdateShops';
export const DELETE_SHOP = (id: number) => `DeleteShops?PkId=${id}`;
export const DOWNLOAD_SHOPS_EXCEL = 'GetBrandTemplateExcel';
export const UPLOAD_SHOPS_EXCEL = 'AcceptBrandExcel';

export const apis = {
  shops: {
    get: (data: IGetShops) => {
      return apiService.post(BRAND_PREFIX + GET_SHOPS, data);
    },
    
    create: (payload: Omit<IShops, 'createAt' | 'createdAt'>) => {
      return apiService.post(BRAND_PREFIX + INSERT_SHOP, [payload]);
    },
    edit: (payload: Omit<IShops, 'createAt' | 'createdAt'>) => {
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
