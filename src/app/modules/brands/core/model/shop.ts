export interface IGetShops {
  name: null | string,
  brandId: null | string,
  itemCode: null | string,
  state: boolean,
  page: number,
  perPage: number
}

export interface IShops {
  pkId?: number,
  name?: string,
  fk_Brand?: number,
  itemCode?: string,
  manager: string,
  address: string,
  phone: string,
  description: string,
  state: boolean,
  createAt?: string,
  createdAt?: string,
}

export interface IShopPayload {
  name: string | null,
  itemCode: string | null,
  brandId: number | null,
  state: boolean,
  page: number,
  perPage: number
}