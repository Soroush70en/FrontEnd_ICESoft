import {Dispatch, FC, SetStateAction, useEffect} from 'react';
import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import FormLabel from '@mui/material/FormLabel';
import Switch from '@mui/material/Switch';
import DialogActions from '@mui/material/DialogActions';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import IconButton from '@mui/material/IconButton';
import {useMutation} from '@tanstack/react-query';
import CloseIcon from '@mui/icons-material/Close';
import {apis} from '@/app/modules/access-points/core/service';
import {useFormik} from 'formik';
import * as yup from 'yup';
import {toast} from 'react-toastify';
import {IAP} from '@/app/modules/access-points/core/model';
import FormControl from '@mui/material/FormControl';
import InputLabel from '@mui/material/InputLabel';
import Select from '@mui/material/Select';
import MenuItem from '@mui/material/MenuItem';
import {IShops} from '@/app/modules/brands/core/model/shop.ts';

type Props = {
  open: boolean,
  setOpenDialog: Dispatch<SetStateAction<boolean>>,
  mode: 'Insert' | 'Update',
  selectedItem: IAP,
  shops: IShops[],
  onChange: () => void,
}

const validationSchema = yup.object({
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
const DialogAP: FC<Props> = ({open, setOpenDialog, mode, selectedItem, shops, onChange}) => {
  
  // ------------------------- mutation --------------------------------
  const {mutate: createAp} = useMutation(apis.ap.create);
  const {mutate: editAp} = useMutation(apis.ap.edit);
  
  // ------------------------- method --------------------------------
  const formik = useFormik({
    initialValues: {...selectedItem},
    validationSchema: validationSchema,
    onSubmit: (values) => {
      if (mode === 'Insert') {
        createAp({...values} as IAP, {
          onSuccess: (res) => {
            if (res) {
              toast.success(` نقطه دسترسی${values.name} با موفقیت ثبت شد `);
              onChange();
            }
          }
        });
      } else {
        editAp({...values} as IAP, {
          onSuccess: (res) => {
            if (res) {
              toast.success(` نقطه دسترسی${values.name} با موفقیت بروزرسانی شد `);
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
  }, [selectedItem]);
  
  // ------------------------- dom --------------------------------
  return (
    <Dialog
      sx={{'& .MuiDialog-paper': {width: '30%', minWidth: '400px'}}}
      maxWidth="sm"
      onClose={() => setOpenDialog(false)}
      open={open}
    >
      <DialogTitle>
        <Box display={'flex'} alignItems={'center'} justifyContent={'space-between'}>
          <Typography variant={'button'}>
            {mode === 'Insert' ? 'افزودن نقطه دسترسی جدید' : 'ویرایش نقطه دسترسی'}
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
              label="نام"
              name="name"
              value={formik.values.name}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={formik.touched.name && Boolean(formik.errors.name)}
              helperText={formik.touched.name && formik.errors.name}/>
          </Box>
          <Box display="flex" width={'80%'} margin={'0 auto 1rem'}>
            <FormControl fullWidth>
              <InputLabel id="Fk-Brand-label">مشخصه فروشگاه</InputLabel>
              <Select
                id="fk_Shop"
                label="مشخصه فروشگاه"
                name="fk_Shop"
                value={formik.values.fk_Shop}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={formik.touched.fk_Shop && Boolean(formik.errors.fk_Shop)}
              >
                {shops.map((item) => (
                  <MenuItem value={item.pkId} key={item.pkId}>{item.name}</MenuItem>
                ))}
              </Select>
            </FormControl>
          </Box>
          <Box display="flex" width={'80%'} margin={'0 auto 1rem'}>
            <TextField
              id="ip"
              color="secondary"
              variant="outlined"
              label="آی پی"
              name="ip"
              value={formik.values.ip}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={formik.touched.ip && Boolean(formik.errors.ip)}
              helperText={formik.touched.ip && formik.errors.ip}/>
          </Box>
          <Box display="flex" width={'80%'} margin={'0 auto 1rem'}>
            <TextField
              id="port"
              color="secondary"
              variant="outlined"
              label="پورت"
              name="port"
              value={formik.values.port}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={formik.touched.port && Boolean(formik.errors.port)}
              helperText={formik.touched.port && formik.errors.port}/>
          </Box>
          <Box display="flex" width={'80%'} margin={'0 auto 1rem'}>
            <TextField
              id="description"
              color="secondary"
              variant="outlined"
              multiline
              label="توضیحات"
              name="description"
              rows={3}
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
  );
};

export default DialogAP;