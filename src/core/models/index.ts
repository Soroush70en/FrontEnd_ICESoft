import {ReactNode} from 'react';

export type WithChildren = {
  children?: ReactNode
}

export interface IPagination {
  page: number,
  perPage: number,
  total: number
}

