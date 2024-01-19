import {IHeaderCell} from '@/core/components/table-list/model.ts';

export const ShopTableHeader: IHeaderCell[] = [
  {
    id: 'row',
    label: 'ردیف',
    textAlign: 'center'
  },
  {
    id: 'itemCode',
    label: 'کدینگ',
    textAlign: 'center'
  },
  {
    id: 'name',
    label: 'نام شعبه',
    textAlign: 'center'
  },
  
  {
    id: 'manager',
    label: 'نام مدیر',
    textAlign: 'center'
  },
  {
    id: 'address',
    label: 'آدرس',
    textAlign: 'center'
  },
  {
    id: 'phone',
    label: 'تلفن همراه',
    textAlign: 'center'
  },
  {
    id: 'description',
    label: 'توضیحات',
    textAlign: 'center'
  },
  {
    id: 'state',
    label: 'وضعیت',
    textAlign: 'center'
  },
  {
    id: 'action',
    label: 'عملیات',
    textAlign: 'center'
  }
];

export const initShop = {
  name: '',
  itemCode: '',
  fk_Brand: 10,
  manager: '',
  address: '',
  phone: '',
  description: '',
  state: true,
  createAt: '',
  createdAt: ''
};

export const initShopPayload = {
  name: null,
  itemCode: null,
  brandId: null,
  state: true
};