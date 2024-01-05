export interface IGetAPs {
  pkId: null | number,
  shopId: null | number,
  name: null | string,
  ip: null | string,
  state: boolean,
  page: number,
  perPage: number
}

export interface IAP {
  pkId?: number,
  itemCode: string,
  name: string,
  fk_Shop?: number,
  ip: string,
  port: null | number,
  description: string,
  state: boolean,
  createAt?: string,
  createdAt?: string,
}