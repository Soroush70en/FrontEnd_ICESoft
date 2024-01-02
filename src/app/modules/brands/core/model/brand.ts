export interface IGetBrands {
  title?: string,
  itemCode?: string,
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