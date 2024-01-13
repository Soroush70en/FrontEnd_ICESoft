import {string} from 'yup';

export interface IGetProductOption {
  title: null | string,
  itemCode?: string,
  state: boolean,
  page: number,
  perPage: number
}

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
  state: boolean,
  page: number,
  perPage: number
}