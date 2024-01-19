import {IHeaderCell} from '@/core/components/table-list/model.ts';

export const ApTableHeader: IHeaderCell[] = [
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
    label: 'نام',
    textAlign: 'center'
  },
  {
    id: 'ip',
    label: 'آی پی',
    textAlign: 'center'
  },
  {
    id: 'port',
    label: 'پورت',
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
    id: 'createAt',
    label: 'تاریخ ایجاد',
    textAlign: 'center'
  },
  {
    id: 'action',
    label: 'عملیات',
    textAlign: 'center'
  }
];

export const initAp = {
  itemCode: '',
  name: '',
  ip: '',
  port: null,
  description: '',
  state: true
};

export const initApPayload = {
  pkId: null,
  shopId: null,
  name: null,
  ip: null,
  state: true
};