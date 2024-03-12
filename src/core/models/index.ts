import {ReactNode} from 'react';

export type WithChildren = {
  children?: ReactNode
}

export interface IPagination {
  page: number,
  perPage: number,
  total: number
}

export enum ROLE {
  SUPER_ADMIN = 'SuperAdmin',
  BRAND_MANAGER = 'BrandManager',
  SHOP_MANAGER = 'ShopManager',
  DEVICE_MANAGER = 'DeviceManager',
  USER = 'User'
}

export enum FieldNameType {
  USER_NAME = 'username',
  FIRST_NAME = 'firstname',
  LAST_NAME = 'lastname',
  MOBILE = 'mobile',
  ROLE = 'role',
  NATIONAL_CODE = 'nationalCode',
  NAME = 'name',
  TITLE = 'title',
  ITEM_CODE = 'itemCode',
  BARCODE = 'barcode',
  IP = 'ip',
  BRAND_ID = 'brandId',
  SHOP_ID = 'shopId',
  TYPE_ID = 'typeId',
  TEMP_ID = 'tempId',
  STATE = 'state',
}

export enum FieldType {
  INPUT,
  SElECT
}

export enum FunctionType {
  API,
  MANUAL
}

export interface IListFilter {
  fieldName: string,
  type: string,
  params: object,
  size: number,
  hide: string[] | [],
  order: number
}

export interface IData {
  title: string,
  type: FieldType,
  url?: string | null,
  data?: any,
  label?: string,
  value?: string,
}

export interface IParam {
  data: IData,
  type: FunctionType
}



