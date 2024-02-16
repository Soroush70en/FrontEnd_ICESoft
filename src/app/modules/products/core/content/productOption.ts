import {IHeaderCell} from '@/core/components/table-list/model.ts';
import * as yup from 'yup';

export const validationSchemaProductOption = yup.object({
  itemCode: yup.string(),
  title: yup.string()
    .required('وارد کردن عنوان الزامی است'),
  description: yup.string(),
  state: yup.boolean()
});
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