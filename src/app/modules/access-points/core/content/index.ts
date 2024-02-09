import {IHeaderCell} from '@/core/components/table-list/model.ts';
import * as yup from 'yup';


export const validationSchema = yup.object({
  itemCode: yup
    .string(),
  name: yup
    .string()
    .min(5, 'نام باید حداقل 5 کاراکتر باشد')
    .required('وارد کردن نام الزامی است'),
  fk_Shop: yup
    .number(),
  ip: yup
    .string()
    .required('وارد کردن آی پی الزامی است'),
  port: yup
    .number()
    .required('وارد کردن پورت الزامی است'),
  description: yup
    .string()
    .min(5, 'توضیحات باید حداقل 5 کاراکتر باشد')
    .required('وارد کردن توضیحات الزامی است'),
  state: yup
    .boolean()
});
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
  fk_Shop: 0,
  port: 0,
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