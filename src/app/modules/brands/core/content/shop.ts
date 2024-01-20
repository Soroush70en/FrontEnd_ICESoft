import {IHeaderCell} from '@/core/components/table-list/model.ts';
import * as yup from 'yup';

export const validationSchemaShop = yup.object({
  name: yup
    .string()
    .required('وارد کردن نام شعبه الزامی است'),
  itemCode: yup
    .string(),
  fk_Brand: yup
    .number()
    .required('انتخاب کردن مشخصه برند الزامی است'),
  manager: yup
    .string()
    .min(5, 'نام مدیر باید حداقل 5 کاراکتر باشد')
    .required('وارد کردن نام مدیر الزامی است'),
  address: yup
    .string()
    .min(5, 'آدرس باید حداقل 5 کاراکتر باشد'),
  phone: yup
    .string()
    .min(11, 'تلفن همراه باید حداقل 11 کاراکتر باشد')
    .matches(/(^09[0-9]{9}$)|(^\u06F0\u06F9[\u06F0-\u06F9]{9})$/, 'فرمت شماره تلفن همراه اشتباه است'),
  description: yup
    .string()
    .min(5, 'توضیحات باید حداقل 5 کاراکتر باشد'),
  state: yup
    .boolean()
});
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