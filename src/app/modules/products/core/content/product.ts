import {IHeaderCell} from '@/core/components/table-list/model.ts';
import * as yup from 'yup';

export const validationSchemaProduct = yup.object({
  itemCode: yup
    .string()
    .required('وارد کردن کدینگ کالا الزامی است'),
  productName: yup
    .string()
    .required('وارد کردن نام محصول الزامی است'),
  fk_PBrand: yup
    .number()
    .required('انتخاب کردن محصول برند الزامی است'),
  fk_PType: yup
    .number()
    .required('انتخاب کردن نوع محصول الزامی است'),
  fk_Temp: yup
    .number(),
  barcode: yup
    .string()
    .required('وارد کردن بارکد الزامی است'),
  description: yup
    .string(),
  item1: yup
    .string(),
  item2: yup
    .string(),
  item3: yup
    .string(),
  item4: yup
    .string(),
  item5: yup
    .string(),
  item6: yup
    .string(),
  item7: yup
    .string(),
  item8: yup
    .string(),
  item9: yup
    .string(),
  item10: yup
    .string(),
  state: yup
    .boolean()
});

export const validationSchemaFeatureProduct = yup.object({
  barcode: yup
    .string()
    .required('وارد کردن بارکد الزامی است'),
  item1: yup
    .string(),
  item2: yup
    .string(),
  item3: yup
    .string(),
  item4: yup
    .string(),
  item5: yup
    .string(),
  item6: yup
    .string(),
  item7: yup
    .string(),
  item8: yup
    .string(),
  item9: yup
    .string(),
  item10: yup
    .string()
});
export const validationSchemaUpdateProduct = yup.object({
  pkId: yup
    .number(),
  productName: yup
    .string()
    .required('وارد کردن نام محصول الزامی است'),
  barcode: yup
    .string()
    .required('وارد کردن بارکد الزامی است'),
  description: yup
    .string()
    .required('وارد کردن توضیحات الزامی است'),
  state: yup
    .boolean()
});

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

export const validationSchemaInsertCostProductShop = yup.object({
  barcode: yup
    .string()
    .required('وارد کردن بارکد الزامی است'),
  shopId: yup
    .number()
    .required('وارد کردن شعبه الزامی است'),
  discart: yup
    .string()
    .nullable(),
  realCost: yup
    .string()
    .required('وارد کردن قیمت الزامی است')
});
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
  productName: '',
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

export const initProductPayload = {
  brandId: null,
  itemCode: null,
  shopId: null,
  typeId: null,
  tempId: null,
  productName: null,
  barcode: null,
  state: true
};
