export interface IGetBrands {
  title: null | string,
  itemCode: null | string,
  state: boolean,
  page: number,
  perPage: number
}

export interface ICreateBrands {
  itemCode: string,
  title: string,
  description: string,
  state: boolean
}