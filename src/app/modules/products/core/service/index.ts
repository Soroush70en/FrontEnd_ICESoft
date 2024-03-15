import apiService from '@/core/services';
import {IProductOption, IProductOptionPayload} from '@/app/modules/products/core/model/productOption.ts';
import {
  ICostProduct, IDiscountProduct, IInsertCostProductForShop,
  IProduct,
  IProductPayload, IUpdateCostProductForShop, IUpdateDiscountProductForShop,
  IUpdateFeatureProduct,
  IUpdateProductProfile
} from '@/app/modules/products/core/model/product.ts';

export const apis = {
  products: {
    get: (data: IProductPayload) => {
      return apiService.post('Product/GetProducts', data);
    },
    getByShopId: (data: IProductPayload) => {
      return apiService.post('Product/GetProductByShopIds', data);
    },
    getByExistShopId: (data: IProductPayload) => {
      return apiService.post('Product/GetProductByExistShopId', data);
    },
    create: (payload: IProduct) => {
      return apiService.post('Product/InsertProducts', [payload]);
    },
    insertCostForShop: (payload: IInsertCostProductForShop) => {
      return apiService.post('Product/InsertProductShops', [payload]);
    },
    edit: (payload: IUpdateProductProfile) => {
      return apiService.put('Product/UpdateProductProfile', payload);
    },
    editFeature: (payload: IUpdateFeatureProduct) => {
      return apiService.put('Product/UpdateProductOptions', payload);
    },
    editCostProductBarcode: (payload: ICostProduct) => {
      return apiService.put('Product/UpdateProductCostWithBarcode', payload);
    },
    editCostProductForShop: (payload: IUpdateCostProductForShop) => {
      return apiService.put('Product/UpdateProductCost', payload);
    },
    editDiscountProductBarcode: (payload: IDiscountProduct) => {
      return apiService.put('Product/UpdateProductDiscartWithBarcode', payload);
    },
    editDiscountProductForShop: (payload: IUpdateDiscountProductForShop) => {
      return apiService.put('Product/UpdateProductDiscart', payload);
    },
    delete: (id: number) => {
      return apiService.delete(`Product/DeleteProducts?PkId=${id}`);
    }
  },
  productBrand: {
    get: (data: IProductOptionPayload) => {
      return apiService.post('Product/GetProductBrand', data);
    },
    
    create: (payload: IProductOption) => {
      return apiService.post('Product/InsertProductBrands', [payload]);
    },
    edit: (payload: IProductOption) => {
      return apiService.put('Product/UpdateProductBrand', payload);
    },
    delete: (id: number) => {
      return apiService.delete(`Product/DeleteProductBrand?PkId=${id}`);
    }
  },
  productType: {
    get: (data: IProductOptionPayload) => {
      return apiService.post('Product/GetProductTypes', data);
    },
    
    create: (payload: IProductOption) => {
      return apiService.post('Product/InsertProductTypes', [payload]);
    },
    edit: (payload: IProductOption) => {
      return apiService.put('Product/UpdateProductTypes', payload);
    },
    delete: (id: number) => {
      return apiService.delete(`Product/DeleteProductTypes?PkId=${id}`);
    }
  }
};
