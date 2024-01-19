import {IHeaderCell} from '@/core/components/table-list/model.ts';

export const ProductOptionTableHeader: IHeaderCell[] = [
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
    id: 'title',
    label: 'عنوان',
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

export const initProductOption = {
  title: '',
  itemCode: '',
  description: '',
  state: true
};

export const initProductOptionPayload = {
  title: null,
  state: true
};