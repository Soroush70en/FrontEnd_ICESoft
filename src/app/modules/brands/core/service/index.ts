import apiService from '@/core/services';
import {IBrand, IBrandPayload} from '@/app/modules/brands/core/model/brand.ts';
import {IShopPayload, IShop} from '@/app/modules/brands/core/model/shop.ts';

export const apis = {
  brands: {
    get: (data: IBrandPayload) => {
      return apiService.post('Brand/GetBrands', data);
    },
    
    create: (payload: IBrand) => {
      return apiService.post('Brand/InsertBrands', [payload]);
    },
    edit: (payload: IBrand) => {
      return apiService.put('Brand/UpdateBrands', payload);
    },
    delete: (id: number) => {
      return apiService.delete(`Brand/DeleteBrands?PkId=${id}`);
    },
    downloadFileExcel: () => {
      return apiService.get('Brand/GetBrandTemplateExcel');
    },
    uploadFileExcel: (file: File) => {
      return apiService.post('Brand/AcceptBrandExcel', file, {
        headers: {
          'Content-Type': 'multipart/form-data'
        }
      });
    }
  },
  shops: {
    get: (data: IShopPayload) => {
      return apiService.post('Brand/GetShops', data);
    },
    
    create: (payload: IShop) => {
      return apiService.post('Brand/InsertShops', [payload]);
    },
    edit: (payload: IShop) => {
      return apiService.put('Brand/UpdateShops', payload);
    },
    delete: (id: number) => {
      return apiService.delete(`Brand/DeleteShops?PkId=${id}`);
    },
    downloadFileExcel: () => {
      return apiService.get('Brand/GetBrandTemplateExcel');
    },
    uploadFileExcel: (file: File) => {
      return apiService.post('Brand/GetBrandTemplateExcel', file, {
        headers: {
          'Content-Type': 'multipart/form-data'
        }
      });
    }
  }
};
