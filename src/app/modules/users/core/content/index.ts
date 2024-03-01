import {IHeaderCell} from '@/core/components/table-list/model.ts';
import * as yup from 'yup';


export const validationSchemaUser = yup.object({
  username: yup
    .string()
    .required('وارد کردن نام کاربری الزامی است'),
  firstname: yup
    .string()
    .required('وارد کردن نام الزامی است'),
  lastname: yup
    .string()
    .required('وارد کردن نام خانوادگی الزامی است'),
  nationalCode: yup
    .string()
    .required('وارد کردن کد ملی الزامی است'),
  mobile: yup
    .string()
    .required('وارد کردن تلفن همراه الزامی است'),
  role: yup
    .string()
    .required('وارد کردن نقش الزامی است'),
  brandId: yup
    .number()
    .required('وارد کردن برند الزامی است'),
  shopId: yup
    .number()
    .required('وارد کردن شعبه الزامی است'),
  password: yup
    .string()
    .required('وارد کردن رمز عبور الزامی است'),
  repeatPassword: yup
    .string()
    .required('وارد کردن تایید رمز عبور الزامی است')
});
export const validationSchemaUserUpdate = yup.object({
  firstname: yup
    .string()
    .required('وارد کردن نام الزامی است'),
  lastname: yup
    .string()
    .required('وارد کردن نام خانوادگی الزامی است'),
  nationalCode: yup
    .string()
    .required('وارد کردن کد ملی الزامی است'),
  mobile: yup
    .string()
    .required('وارد کردن تلفن همراه الزامی است'),
  state: yup
    .boolean()
});

export const validationSchemaInsertRole = yup.object({
  role: yup
    .string()
    .required('وارد کردن نقش الزامی است'),
  shopId: yup
    .number()
    .required('وارد کردن شعبه الزامی است')
});

export const validationSchemaChangePassword = yup.object({
  username: yup
    .string()
    .required('وارد کردن نام کاربری الزامی است'),
  password: yup
    .string()
    .required('وارد کردن رمز عبور الزامی است'),
  newPassword: yup
    .string()
    .required('وارد کردن رمز عبور جدید الزامی است'),
  repeatPassword: yup
    .string()
    .required('وارد کردن تایید رمز عبور الزامی است')
});
export const UsersTableHeader: IHeaderCell[] = [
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
    id: 'username',
    label: 'نام کاربری',
    textAlign: 'center'
  },
  {
    id: 'fullname',
    label: 'نام و نام خانوادگی',
    textAlign: 'center'
  },
  {
    id: 'nationalCode',
    label: 'کد ملی',
    textAlign: 'center'
  },
  {
    id: 'mobile',
    label: 'تلفن همراه',
    textAlign: 'center'
  },
  {
    id: 'brandName',
    label: 'برند',
    textAlign: 'center'
  },
  {
    id: 'roles',
    label: 'نقش ها',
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

export const initUser = {
  itemCode: '',
  username: '',
  firstname: '',
  lastname: '',
  fullname: '',
  nationalCode: '',
  mobile: '',
  state: true,
  brandId: null,
  brandName: '',
  roles: []
};
export const initUserRegister = {
  username: '',
  mobile: '',
  firstname: '',
  lastname: '',
  nationalCode: '',
  role: '',
  brandId: null,
  shopId: null,
  password: '',
  repeatPassword: ''
};

export const initUsersPayload = {
  pkId: null,
  username: null,
  firstname: null,
  lastname: null,
  brandId: null,
  mobile: null,
  role: null,
  nationalCode: null,
  itemCode: null,
  state: true
};