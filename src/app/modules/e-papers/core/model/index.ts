export interface IEPaper {
  tagId?: string,
  pkId?: number,
  itemCode: string,
  name: string,
  fk_AP?: number,
  fk_ProductShop?: number,
  fk_Shop?: number,
  fk_Template?: number,
  location: string,
  state: boolean,
  createAt?: string,
  createdAt?: string,
}

export interface IEPaperPayload {
  pkId: null | number,
  productId: number | null,
  tempId: number | null,
  apId: null | number,
  barcode: null | string,
  name: null | string,
  ip: null | string,
  state: boolean,
  page: number,
  perPage: number
}