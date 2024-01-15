export interface IGetBrands {
  title: null | string,
  itemCode: null | string,
  state: boolean,
  page: number,
  perPage: number
}

export interface IBrands {
  pkId?: number,
  itemCode?: string,
  title: string,
  description: string,
  state: boolean,
  createAt?: string,
  createdAt?: string,
}

export interface IBrandPayload {
  title: string | null,
  itemCode: string | null,
  state: boolean,
  page: number,
  perPage: number
}