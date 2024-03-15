import {IHeaderCell} from '@/core/components/table-list/model.ts';
import * as yup from 'yup';

export const validationSchemaUpdateCostProduct = yup.object({
  barcode: yup
    .string()
    .required('وارد کردن بارکد الزامی است'),
  realCost: yup
    .string()
    .required('وارد کردن قیمت الزامی است')
});

export const validationSchemaUpdateCostProductForShop = yup.object({
  shopId: yup
    .number()
    .required('وارد کردن شعبه الزامی است'),
  barcode: yup
    .string()
    .required('وارد کردن بارکد الزامی است'),
  realCost: yup
    .string()
    .required('وارد کردن قیمت الزامی است')
});

export const validationSchemaUpdateDiscountProduct = yup.object({
  barcode: yup
    .string()
    .required('وارد کردن بارکد الزامی است'),
  discart: yup
    .string()
    .required('وارد کردن تخفیف الزامی است')
});

export const validationSchemaUpdateDiscountProductForShop = yup.object({
  shopId: yup
    .number()
    .required('وارد کردن شعبه الزامی است'),
  barcode: yup
    .string()
    .required('وارد کردن بارکد الزامی است'),
  discart: yup
    .string()
    .required('وارد کردن تخفیف الزامی است')
});

export const ProductsShopTableHeader: IHeaderCell[] = [
  {
    id: 'row',
    label: 'ردیف',
    textAlign: 'center'
  },
  {
    id: 'barcode',
    label: 'بارکد',
    textAlign: 'center'
  },
  {
    id: 'productName',
    label: 'عنوان',
    textAlign: 'center'
  },
  {
    id: 'brandName',
    label: 'مشتری',
    textAlign: 'center'
  },
  {
    id: 'shopName',
    label: 'نام شعبه',
    textAlign: 'center'
  },
  {
    id: 'typeName',
    label: 'نوع محصول',
    textAlign: 'center'
  },
  
  {
    id: 'realCost',
    label: 'قیمت پایه (ریال)',
    textAlign: 'center'
  },
  {
    id: 'discart',
    label: 'تخفیف (درصد)',
    textAlign: 'center'
  },
  {
    id: 'costWithDiscart',
    label: 'قیمت نهایی (ریال)',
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

