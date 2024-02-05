export interface IGetEPapers {
  // pkId: null | number,
  // productId: null | number,
  // apId: null | number,
  // barcode: null | string,
  // name: null | string,
  // ip: null | string,
  title: null | string,
  itemCode: null | string,
  state: boolean,
  page: number,
  perPage: number
}

export interface IEPaper {
  pkId?: number,
  itemCode?: string,
  title: string,
  description: string,
  state: boolean,
  createAt?: string,
  createdAt?: string,
}

export interface IEPaperPayload {
  title: string | null,
  itemCode: string | null,
  state: boolean,
  page: number,
  perPage: number
}