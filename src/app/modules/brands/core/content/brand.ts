import {IHeaderCell} from '@/core/components/table-list/model.ts';
import * as yup from 'yup';

export const validationSchemaBrand = yup.object({
  itemCode: yup
    .string(),
  title: yup
    .string()
    .required('وارد کردن عنوان الزامی است'),
  description: yup
    .string()
    .min(5, 'حوزه خدمات باید حداقل 5 کاراکتر باشد'),
  state: yup
    .boolean()
});
export const BrandTableHeader: IHeaderCell[] = [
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

export const initBrand = {
  itemCode: '',
  title: '',
  description: '',
  state: true
};

export const initBrandPayload = {
  title: null,
  itemCode: null,
  state: true
};