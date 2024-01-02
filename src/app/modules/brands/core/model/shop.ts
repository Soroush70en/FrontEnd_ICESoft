export interface IGetShops {
  name?: string,
  brandId?: string,
  itemCode?: string,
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