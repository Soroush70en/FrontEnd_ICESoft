import {Dispatch, FC, SetStateAction, useContext, useEffect} from 'react';
import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import DialogActions from '@mui/material/DialogActions';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import {useMutation} from '@tanstack/react-query';
import {apis} from '@/app/modules/users/core/service';
import {useFormik} from 'formik';
import {toast} from 'react-toastify';
import FormControl from '@mui/material/FormControl';
import InputLabel from '@mui/material/InputLabel';
import Select from '@mui/material/Select';
import MenuItem from '@mui/material/MenuItem';
import {IShop} from '@/app/modules/brands/core/model/shop.ts';
import Grid from '@mui/material/Grid';
import {IBrand} from '@/app/modules/brands/core/model/brand.ts';
import {validationSchemaUser} from '@/app/modules/users/core/content';
import {UserContext} from '@/core/context/UserContext.tsx';
import {ROLE} from '@/core/models';

type Props = {
  open: boolean,
  setOpenDialog: Dispatch<SetStateAction<boolean>>,
  selectedItem: IUserRegister,
  brands: IBrand[],
  shops: IShop[],
  roles: IRole[],
  onChange: () => void,
}

const DialogUserRegister: FC<Props> = ({open, setOpenDialog, selectedItem, brands, shops, roles, onChange}) => {
  
  // ------------------------- apisMethods --------------------------------
  const {mutate: register} = useMutation(apis.user.register);
  
  // ------------------- context --------------------
  const {user} = useContext(UserContext);
  // ------------------------- method --------------------------------
  const formik = useFormik({
    initialValues: {...selectedItem},
    validationSchema: validationSchemaUser,
    onSubmit: (values) => {
      console.log(values, 'values')
      register({...values} as IUserRegister, {
        onSuccess: (res) => {
          if (res) {
            toast.success(` کاربر${values.firstname + ' ' + values.lastname} با موفقیت ثبت شد `);
            onChange();
          }
        }
      });
    }
  });
  
  // ------------------------- useEffects --------------------------------
  useEffect(() => {
    formik.setValues(selectedItem);
  }, [selectedItem]);
  
  useEffect(() => {
    if (formik.values.role === ROLE.SUPER_ADMIN) {
      formik.setFieldValue('brandId', null)
      formik.setFieldValue('shopId', null)
    } else if (formik.values.role === ROLE.BRAND_MANAGER) {
      if (user.role.roleName === ROLE.BRAND_MANAGER) {
        formik.setFieldValue('brandId', user.role.brandId)
        formik.setFieldValue('shopId', null)
      } else {
        formik.setFieldValue('shopId', null)
      }
    } else if (formik.values.role === ROLE.SHOP_MANAGER) {
      if (user.role.roleName === ROLE.SHOP_MANAGER) {
        formik.setFieldValue('brandId', user.role.brandId)
        formik.setFieldValue('shopId', user.role.shopId)
      }
    }
  }, [formik.values.role]);
  
  // ------------------------- dom --------------------------------
  return (
    <Dialog
      sx={{'& .MuiDialog-paper': {width: '30%', minWidth: '400px'}}}
      maxWidth="sm"
      open={open}
    >
      <DialogTitle>
        <Box display={'flex'} alignItems={'center'} justifyContent={'space-between'}>
          <Typography variant={'button'}>
            افزودن کاربر جدید
          </Typography>
        </Box>
      </DialogTitle>
      <form onSubmit={formik.handleSubmit}>
        <DialogContent dividers>
          <Grid container alignItems={'center'} spacing={'20px'}>
            <Grid item xs={12} display={'flex'} gap={'20px'}>
              <Grid item xs={12} md={6}>
                <TextField
                  id="firstname"
                  color="secondary"
                  variant="outlined"
                  label="نام"
                  name="firstname"
                  value={formik.values.firstname}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  error={formik.touched.firstname && Boolean(formik.errors.firstname)}
                  helperText={formik.touched.firstname && formik.errors.firstname}/>
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  id="lastname"
                  color="secondary"
                  variant="outlined"
                  label="نام خانوادگی"
                  name="lastname"
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  error={formik.touched.lastname && Boolean(formik.errors.lastname)}
                  helperText={formik.touched.lastname && formik.errors.lastname}/>
              </Grid>
            </Grid>
            <Grid item xs={12} display={'flex'} gap={'20px'}>
              <Grid item xs={12} md={6}>
                <TextField
                  id="nationalCode"
                  color="secondary"
                  variant="outlined"
                  label="کد ملی"
                  name="nationalCode"
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  error={formik.touched.nationalCode && Boolean(formik.errors.nationalCode)}
                  helperText={formik.touched.nationalCode && formik.errors.nationalCode}/>
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  id="mobile"
                  color="secondary"
                  variant="outlined"
                  label="تلفن همراه"
                  name="mobile"
                  value={formik.values.mobile}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  error={formik.touched.mobile && Boolean(formik.errors.mobile)}
                  helperText={formik.touched.mobile && formik.errors.mobile}/>
              </Grid>
            </Grid>
            <Grid item xs={12}>
              <FormControl fullWidth>
                <InputLabel id="Fk-Brand-label"> نقش</InputLabel>
                <Select
                  id="role"
                  label="نقش"
                  name="role"
                  value={formik.values?.role}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  error={formik.touched?.role && Boolean(formik.errors?.role)}
                >
                  {roles?.map((item, index) => (
                    <MenuItem value={item.roleName} key={index}>{item.pRoleName}</MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>
            {
              (user.role.roleName !== ROLE.SHOP_MANAGER && formik.values?.role !== ROLE.SUPER_ADMIN) &&
              <Grid item xs={12} display={'flex'} gap={'20px'}>
                <Grid item xs={12} md={formik.values.role !== ROLE.BRAND_MANAGER ? 6 : 12}>
                  <FormControl fullWidth>
                    <InputLabel id="Fk-Brand-label"> سازمان/فروشگاه</InputLabel>
                    <Select
                      id="brandId"
                      label="سازمان/فروشگاه"
                      name="brandId"
                      // disabled={user.role.roleName === ROLE.BRAND_MANAGER}
                      value={formik.values?.brandId}
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                      error={formik.touched?.brandId && Boolean(formik.errors?.brandId)}
                    >
                      {brands.map((item, index) => (
                        <MenuItem value={item.pkId} key={index}>{item.title}</MenuItem>
                      ))}
                    </Select>
                  </FormControl>
                </Grid>
                {formik.values.role !== ROLE.BRAND_MANAGER &&
                  <Grid item xs={12} md={6}>
                    <FormControl fullWidth>
                      <InputLabel id="Fk-Brand-label"> شعبه</InputLabel>
                      <Select
                        id="shopId"
                        label=" شعبه"
                        name="shopId"
                        value={formik.values?.shopId}
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                        error={formik.touched?.shopId && Boolean(formik.errors?.shopId)}
                      >
                        {shops.filter(item => item.fk_Brand === formik.values.brandId).map((item, index) => (
                          <MenuItem value={item.pkId} key={index}>{item.name}</MenuItem>
                        ))}
                      </Select>
                    </FormControl>
                  </Grid>
                }
              </Grid>
            }
            <Grid item xs={12} display={'flex'} gap={'20px'}>
              <Grid item xs={12} md={6}>
                <TextField
                  id="password"
                  color="secondary"
                  variant="outlined"
                  label="رمز عبور"
                  name="password"
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  error={formik.touched.password && Boolean(formik.errors.password)}
                  helperText={formik.touched.password && formik.errors.password}/>
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  id="repeatPassword"
                  color="secondary"
                  variant="outlined"
                  label="تایید رمز عبور"
                  name="repeatPassword"
                  value={formik.values.repeatPassword}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  error={formik.touched.repeatPassword && Boolean(formik.errors.repeatPassword)}
                  helperText={formik.touched.repeatPassword && formik.errors.repeatPassword}/>
              </Grid>
            </Grid>
          </Grid>
        </DialogContent>
        <DialogActions>
          <Box display={'flex'} alignItems={'center'} p={'8px 15px'} gap={'8px'}>
            <Button autoFocus color={'secondary'} onClick={() => setOpenDialog(false)}>
              انصراف
            </Button>
            <Button variant={'contained'} type="submit">ثبت نام</Button>
          </Box>
        </DialogActions>
      </form>
    </Dialog>
  );
};

export default DialogUserRegister;