import {IHeaderCell} from '@/core/components/table-list/model.ts';

export const ProductTableHeader: IHeaderCell[] = [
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
    label: 'عنوان',
    textAlign: 'center'
  },
  {
    id: 'barcode',
    label: 'بارکد',
    textAlign: 'center'
  },
  {
    id: 'discart',
    label: 'تخفیف',
    textAlign: 'center'
  },
  {
    id: 'realCost',
    label: 'قیمت واقعی',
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

export const initProduct = {
  fk_PBrand: 0,
  fk_PType: 0,
  fk_Temp: 0,
  name: '',
  description: '',
  barcode: '',
  realCost: 0,
  discart: 0,
  weight: '',
  item1: '',
  item2: '',
  item3: '',
  item4: '',
  item5: '',
  item6: '',
  item7: '',
  item8: '',
  item9: '',
  item10: '',
  state: true
};