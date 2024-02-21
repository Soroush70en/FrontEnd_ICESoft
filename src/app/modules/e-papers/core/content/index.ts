import {IHeaderCell} from '@/core/components/table-list/model.ts';
import * as yup from 'yup';

export const validationSchemaEPaper = yup.object({
  tagId: yup
    .string(),
  itemCode: yup
    .string()
    .required('وارد کردن کدینگ الزامی است'),
  name: yup
    .string()
    .required('وارد کردن نام الزامی است'),
  location: yup
    .string()
    .required('وارد کردن موقعیت دستگاه الزامی است'),
  state: yup
    .boolean(),
  fk_Shop: yup
    .number()
    .required('وارد کردن فروشگاه الزامی است'),
  fk_ProductShop: yup
    .number()
    .required('وارد کردن  کالا الزامی است'),
  fk_AP: yup
    .number()
    .required('وارد کردن  نقطه دسترسی الزامی است'),
  fk_Template: yup
    .number()
    .required('وارد کردن  تمپلیت الزامی است')
});
export const EPaperTableHeader: IHeaderCell[] = [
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
    id: 'location',
    label: 'موقعیت',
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

export const initEPaper = {
  tagId: '',
  name: '',
  productId: 0,
  apId: 0,
  location: '',
  itemCode: '',
  state: true
};

export const initEPaperPayload = {
  pkId: null,
  productId: null,
  tempId: null,
  apId: null,
  barcode: null,
  name: null,
  ip: null,
  state: true
};