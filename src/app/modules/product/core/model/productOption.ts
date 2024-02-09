export interface IProductOption {
  pkId?: number,
  itemCode?: string,
  title: string,
  description: string,
  state: boolean,
  createAt?: string,
  createdAt?: string,
}

export interface IProductOptionPayload {
  title: string | null,
  itemCode?: string,
  state: boolean,
  page: number,
  perPage: number
}