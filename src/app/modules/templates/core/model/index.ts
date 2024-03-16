export interface IModel {
  brand: string,
  title: string,
  palet: string,
  resolution: string,
}

export interface ITemplate {
  pkId?: number,
  name: string,
  preview: string,
  model: IModel
  state: boolean,
  createAt?: string,
  createdAt?: string,
}

export interface ITemplatePayload {
  pkId: number | null
  name: string | null,
  modelId: number | null,
  state: boolean,
  page: number,
  perPage: number
}