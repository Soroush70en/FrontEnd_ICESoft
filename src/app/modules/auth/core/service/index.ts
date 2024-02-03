import apiService from '@/core/services';
import {IGetShops, IShops} from '@/app/modules/brands/core/model/shop.ts';

// brands api url
const BRAND_PREFIX = 'Brand/';

// shops api url
export const GET_SHOPS = 'GetShops';
export const INSERT_SHOP = 'InsertShops';
export const UPDATE_SHOP = 'UpdateShops';

export const apis = {
  shops: {
    get: (data: IGetShops) => {
      return apiService.post(BRAND_PREFIX + GET_SHOPS, data);
    },
    
    create: (payload: IShops) => {
      return apiService.post(BRAND_PREFIX + INSERT_SHOP, [payload]);
    },
    edit: (payload: IShops) => {
      return apiService.put(BRAND_PREFIX + UPDATE_SHOP, payload);
    }
  }
};
