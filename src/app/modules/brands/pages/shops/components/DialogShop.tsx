import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';
import FormLabel from '@mui/material/FormLabel';
import Switch from '@mui/material/Switch';
import DialogActions from '@mui/material/DialogActions';
import Select from '@mui/material/Select';
import FormControl from '@mui/material/FormControl';
import InputLabel from '@mui/material/InputLabel';
import MenuItem from '@mui/material/MenuItem';
import {Dispatch, FC, SetStateAction, useEffect} from 'react';
import {useMutation} from '@tanstack/react-query';
import {apis} from '@/app/modules/brands/core/service';
import {useFormik} from 'formik';
import * as yup from 'yup';
import {IBrands} from '@/app/modules/brands/core/model/brand.ts';
import {toast} from 'react-toastify';
import {IShops} from '@/app/modules/brands/core/model/shop.ts';
import Typography from '@mui/material/Typography';
import IconButton from '@mui/material/IconButton';
import CloseIcon from '@mui/icons-material/Close';

type Props = {
  open: boolean,
  setOpenDialog: Dispatch<SetStateAction<boolean>>,
  mode: 'Insert' | 'Update',
  selectedItem: IShops,
  brands: IBrands[]
  onChange: () => void,
}

const validationSchema = yup.object({
  name: yup
    .string()
    .min(5, 'نام فروشگاه باید حداقل 5 کاراکتر باشد')
    .required('وارد کردن نام فروشگاه الزامی است'),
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
    .min(5, 'آدرس باید حداقل 5 کاراکتر باشد')
    .required('وارد کردن آدرس الزامی است'),
  phone: yup
    .string()
    .min(11, 'تلفن همراه باید حداقل 11 کاراکتر باشد')
    .required('وارد کردن تلفن همراه الزامی است'),
  description: yup
    .string()
    .min(5, 'توضیحات باید حداقل 5 کاراکتر باشد')
    .required('وارد کردن توضیحات الزامی است'),
  state: yup
    .boolean()
});
const DialogShop: FC<Props> = ({open, setOpenDialog, mode, selectedItem, brands, onChange}) => {
  
  // ------------------------- variables --------------------------------
  
  
  // ------------------------- mutation --------------------------------
  const {mutate: createShop} = useMutation(apis.shops.create);
  const {mutate: editShop} = useMutation(apis.shops.edit);
  
  // ------------------------- method --------------------------------
  const formik = useFormik({
    initialValues: {...selectedItem},
    validationSchema: validationSchema,
    onSubmit: (values) => {
      if (mode === 'Insert') {
        createShop({...values} as IShops, {
          onSuccess: (res) => {
            if (res) {
              toast.success(` برند${values.name} با موفقیت ثبت شد `);
              onChange();
            }
          }
        });
      } else {
        editShop({...values} as IShops, {
          onSuccess: (res) => {
            if (res) {
              toast.success(` برند${values.name} با موفقیت بروزرسانی شد `);
              onChange();
            }
          }
        });
      }
    }
  });
  
  // ------------------------- useEffects --------------------------------
  useEffect(() => {
    formik.setValues(selectedItem);
    console.log(selectedItem, 'log');
  }, [selectedItem]);
  
  // ------------------------- dom --------------------------------
  return (
    <Dialog
      sx={{'& .MuiDialog-paper': {width: '30%'}}}
      maxWidth="sm"
      onClose={() => setOpenDialog(false)}
      open={open}
    >
      <DialogTitle>
        <Box display={'flex'} alignItems={'center'} justifyContent={'space-between'}>
          <Typography variant={'button'}>
            {mode === 'Insert' ? 'افزودن فروشگاه جدید' : 'ویرایش فروشگاه'}
          </Typography>
          <IconButton
            sx={{width: '18px', height: '18px', marginLeft: '5px'}}
            onClick={() => setOpenDialog(false)}
          >
            <CloseIcon/>
          </IconButton>
        </Box>
      </DialogTitle>
      <form onSubmit={formik.handleSubmit}>
        <DialogContent dividers>
          {mode === 'Insert' && (
            <Box display="flex" width={'80%'} margin={'0 auto 1rem'}>
              <TextField
                id="itemCode"
                color="secondary"
                variant="outlined"
                label="کدینگ"
                name="itemCode"
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={formik.touched.itemCode && Boolean(formik.errors.itemCode)}
                helperText={formik.touched.itemCode && formik.errors.itemCode}/>
            </Box>
          )}
          <Box display="flex" width={'80%'} margin={'0 auto 1rem'}>
            <TextField
              id="name"
              color="secondary"
              variant="outlined"
              label="نام فروشگاه"
              name="name"
              value={formik.values.name}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={formik.touched.name && Boolean(formik.errors.name)}
              helperText={formik.touched.name && formik.errors.name}/>
          </Box>
          <Box display="flex" width={'80%'} margin={'0 auto 1rem'}>
            <FormControl fullWidth>
              <InputLabel id="Fk-Brand-label">مشخصه برند</InputLabel>
              <Select
                id="fk_Brand"
                label="مشخصه برند"
                name="fk_Brand"
                value={formik.values.fk_Brand}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={formik.touched.fk_Brand && Boolean(formik.errors.fk_Brand)}
              >
                {brands.map((item) => (
                  <MenuItem value={item.pkId} key={item.pkId}>{item.title}</MenuItem>
                ))}
              </Select>
            </FormControl>
          </Box>
          <Box display="flex" width={'80%'} margin={'0 auto 1rem'}>
            <TextField
              id="manager"
              color="secondary"
              variant="outlined"
              label="نام مدیر"
              name="manager"
              value={formik.values.manager}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={formik.touched.manager && Boolean(formik.errors.manager)}
              helperText={formik.touched.manager && formik.errors.manager}/>
          </Box>
          <Box display="flex" width={'80%'} margin={'0 auto 1rem'}>
            <TextField
              id="address"
              color="secondary"
              variant="outlined"
              multiline
              label="آدرس"
              name="address"
              value={formik.values.address}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={formik.touched.address && Boolean(formik.errors.address)}
              helperText={formik.touched.address && formik.errors.address}/>
          </Box>
          <Box display="flex" width={'80%'} margin={'0 auto 1rem'}>
            <TextField
              id="phone"
              color="secondary"
              variant="outlined"
              label="تلفن همراه"
              name="phone"
              value={formik.values.phone}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={formik.touched.phone && Boolean(formik.errors.phone)}
              helperText={formik.touched.phone && formik.errors.phone}/>
          </Box>
          <Box display="flex" width={'80%'} margin={'0 auto 1rem'}>
            <TextField
              id="description"
              color="secondary"
              variant="outlined"
              multiline
              label="توضیحات"
              name="description"
              value={formik.values.description}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={formik.touched.description && Boolean(formik.errors.description)}
              helperText={formik.touched.description && formik.errors.description}/>
          </Box>
          <Box display="flex" width={'80%'} margin={'0 auto 1rem'} gap={'5px'}>
            <FormLabel>وضعیت</FormLabel>
            <Switch
              defaultChecked
              name="state"
              value={formik.values.state}
              onChange={formik.handleChange}/>
          </Box>
        </DialogContent>
        <DialogActions>
          <Button autoFocus onClick={() => setOpenDialog(false)}>
            انصراف
          </Button>
          <Button type="submit">{mode === 'Insert' ? 'ثبت' : 'ویرایش'}</Button>
        </DialogActions>
      </form>
    </Dialog>
  )
  ;
};

export default DialogShop;