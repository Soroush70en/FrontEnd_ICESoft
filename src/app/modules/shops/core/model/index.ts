export interface IGetShops {
  name: null | string,
  brandId: null | string,
  itemCode: null | string,
  state: boolean,
  page: number,
  perPage: number
}

export interface IShops {
  name: null | string,
  Fk_Brand: null | string,
  itemCode?: string,
  manager: string,
  address: string,
  phone: string,
  description: string,
  state: boolean,
}