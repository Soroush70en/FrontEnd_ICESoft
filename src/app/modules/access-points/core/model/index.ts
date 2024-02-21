export interface IAP {
  pkId?: number,
  itemCode: string,
  name: string,
  fk_Shop?: number | null,
  ip: string,
  port: null | number,
  storeCode: string | null,
  stationCode: string | null,
  description: string,
  state: boolean,
  createAt?: string,
  createdAt?: string,
}

export interface IApPayload {
  pkId: number | null,
  shopId: number | null,
  name: string | null,
  ip: string | null,
  storeCode: string | null,
  stationCode: string | null,
  state: boolean,
  page: number,
  perPage: number
}