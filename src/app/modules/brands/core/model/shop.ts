export interface IShop {
  shopId?: number,
  name?: string,
  fk_Brand?: number,
  brandName?: string,
  itemCode?: string,
  manager: string,
  address: string,
  phone: string,
  description: string,
  state: boolean,
  createAt?: string,
  createdAt?: string,
}

export interface IShopPayload {
  name: string | null,
  itemCode: string | null,
  brandId: number | null,
  state: boolean,
  page: number,
  perPage: number
}