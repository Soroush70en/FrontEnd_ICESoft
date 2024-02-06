import * as yup from 'yup';

export const validationSchemaLogin = yup.object({
  username: yup
    .string()
    .required('وارد کردن نام کاربری اجباری است'),
  password: yup
    .string()
    .required('وارد کردن رمز عبور اجباری است')
});