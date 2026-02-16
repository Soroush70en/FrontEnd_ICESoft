import {IHeaderCell} from '@/core/components/table-list/model.ts';
import * as yup from 'yup';

export const validationSchemaTemplate = yup.object({
  tagId: yup
    .string()
    .required('وارد کردن تگ دستگاه الزامی است'),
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
  fk_Product: yup
    .string()
    .required('وارد کردن  کالا الزامی است'),
  fk_Ap: yup
    .string()
    .required('وارد کردن  نقطه دسترسی الزامی است')
  // fk_Template: yup
  //   .string()
  //   .required('وارد کردن  تمپلیت الزامی است')
});
export const TemplateTableHeader: IHeaderCell[] = [
  {
    id: 'row',
    label: 'ردیف',
    textAlign: 'center'
  },
  {
    id: 'preview',
    label: 'پیش نمایش عکس',
    textAlign: 'center'
  },
  {
    id: 'name',
    label: 'نام',
    textAlign: 'center'
  },
  {
    id: 'modelBrand',
    label: 'مدل سازمان/فروشگاه',
    textAlign: 'center'
  },
  {
    id: 'modelTitle',
    label: 'عنوان مدل',
    textAlign: 'center'
  },
  {
    id: 'modelPalette',
    label: 'پلت مدل',
    textAlign: 'center'
  },
  {
    id: 'modelResolution',
    label: 'رزولوشن مدل',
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
  }
];

// export const initTemplate = {
//   tagId: '',
//   name: '',
//   productId: 0,
//   apId: 0,
//   location: '',
//   itemCode: '',
//   state: true
// };

export const initTemplatePayload = {
  pkId: null,
  name: null,
  modelId: null,
  state: true
};