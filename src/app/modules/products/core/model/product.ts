export interface IProduct {
  pkId?: number,
  shopId?: number,
  fk_PBrand?: number,
  fk_PType?: number,
  fk_Temp: null | number
  brand?: string,
  brandName?: string,
  typeName?: string,
  shopName?: string,
  productName: string,
  type?: string,
  itemCode?: string,
  description: string,
  barcode: string,
  realCost?: number,
  discart?: number,
  costWithDiscart?: number,
  item1: null | string,
  item2: null | string,
  item3: null | string,
  item4: null | string,
  item5: null | string,
  item6: null | string,
  item7: null | string,
  item8: null | string,
  item9: null | string,
  item10: null | string,
  state: boolean,
  createAt?: string,
  createdAt?: string,
}

export interface IProductPayload {
  brandId: null | number,
  shopId: null | number,
  itemCode?: string | null,
  typeId: null | number,
  tempId: null | number,
  productName: null | string,
  barcode: null | string,
  state: boolean,
  page: number,
  perPage: number
}

export interface IUpdateProductProfile {
  pkId: number,
  productName: string,
  barcode: string,
  description: string,
  state: boolean
}

export interface IFeatureProduct {
  barcode: string,
  item1: null | string,
  item2: null | string,
  item3: null | string,
  item4: null | string,
  item5: null | string,
  item6: null | string,
  item7: null | string,
  item8: null | string,
  item9: null | string,
  item10: null | string,
}

export interface IUpdateFeatureProduct {
  products: IFeatureProduct[];
}

export interface IInsertCostProductForShop {
  barcode: string,
  shopId: number | null,
  realCost: number | null,
  discart: number | null
}

export interface ICostProduct {
  barcode: string,
  realCost: number | null,
}

export interface ICostProductForShop {
  shopId: number,
  barcode: string,
  realCost: number | null,
}

export interface IUpdateCostProductForShop {
  shopId: number,
  products: ICostProduct[]
}

export interface IDiscountProduct {
  barcode: string,
  discart: number | null,
}

export interface IDiscountProductForShop {
  shopId: number,
  barcode: string,
  discart: number | null,
}

export interface IUpdateDiscountProductForShop {
  shopId: number,
  products: IDiscountProduct[]
}

