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
import {IBrand} from '@/app/modules/brands/core/model/brand.ts';
import {toast} from 'react-toastify';
import {IShop} from '@/app/modules/brands/core/model/shop.ts';
import Typography from '@mui/material/Typography';
import {validationSchemaShop} from '@/app/modules/brands/core/content/shop.ts';
import Grid from '@mui/material/Grid';

type Props = {
  open: boolean,
  setOpenDialog: Dispatch<SetStateAction<boolean>>,
  mode: 'Insert' | 'Update',
  selectedItem: IShop,
  brands: IBrand[]
  onChange: () => void,
}

const DialogShop: FC<Props> = ({open, setOpenDialog, mode, selectedItem, brands, onChange}) => {
  
  // ------------------------- apisMethods --------------------------------
  const {mutate: createShop} = useMutation(apis.shops.create);
  const {mutate: editShop} = useMutation(apis.shops.edit);
  
  // ------------------------- method --------------------------------
  const formik = useFormik({
    initialValues: {...selectedItem},
    validationSchema: validationSchemaShop,
    onSubmit: (values) => {
      if (mode === 'Insert') {
        createShop({...values} as IShop, {
          onSuccess: (res) => {
            if (res) {
              toast.success(` برند${values.name} با موفقیت ثبت شد `);
              onChange();
            }
          }
        });
      } else {
        editShop({...values} as IShop, {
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
            {mode === 'Insert' ? 'افزودن شعبه جدید' : 'ویرایش شعبه'}
          </Typography>
          {/* <IconButton*/}
          {/*  sx={{width: '18px', height: '18px', marginLeft: '5px'}}*/}
          {/*  onClick={() => setOpenDialog(false)}*/}
          {/* >*/}
          {/*  <CloseIcon/>*/}
          {/* </IconButton>*/}
        </Box>
      </DialogTitle>
      <form onSubmit={formik.handleSubmit}>
        <DialogContent dividers>
          <Grid container spacing={'20px'} alignItems={'center'}>
            <Grid item xs={12} display={'flex'} gap={'20px'}>
              {mode === 'Insert' && (
                <Grid item xs={12} lg={6}>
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
                </Grid>
              )}
              <Grid item xs={12} lg={6}>
                <TextField
                  id="name"
                  color="secondary"
                  variant="outlined"
                  label="نام شعبه"
                  name="name"
                  value={formik.values.name}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  error={formik.touched.name && Boolean(formik.errors.name)}
                  helperText={formik.touched.name && formik.errors.name}/>
              </Grid>
            </Grid>
            <Grid item xs={12} display={'flex'} gap={'20px'}>
              <Grid item xs={12} lg={6}>
                <FormControl fullWidth>
                  <InputLabel id="Fk-Brand-label">مشخصه برند</InputLabel>
                  <Select
                    id="fk_Brand"
                    label="مشخصه برند"
                    name="fk_Brand"
                    value={formik.values?.fk_Brand}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    error={formik.touched?.fk_Brand && Boolean(formik.errors?.fk_Brand)}
                  >
                    {brands.map((item, index) => (
                      <MenuItem value={item.pkId} key={index}>{item.title}</MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Grid>
              <Grid item xs={12} lg={6}>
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
              </Grid>
            </Grid>
            <Grid item xs={12} display={'flex'} gap={'20px'}>
              <Grid item xs={12} lg={6}>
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
              </Grid>
              <Grid item xs={12} lg={6} alignItems={'center'}>
                <FormLabel>وضعیت شعبه</FormLabel>
                <Switch
                  defaultChecked
                  name="state"
                  value={formik.values.state}
                  onChange={formik.handleChange}/>
              </Grid>
            </Grid>
            <Grid item xs={12}>
              <TextField
                id="address"
                color="secondary"
                variant="outlined"
                label="آدرس"
                multiline
                name="address"
                value={formik.values.address}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={formik.touched.address && Boolean(formik.errors.address)}
                helperText={formik.touched.address && formik.errors.address}/>
            </Grid>
            <Grid item xs={12}>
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
            </Grid>
          </Grid>
        </DialogContent>
        <DialogActions>
          <Box display={'flex'} alignItems={'center'} p={'8px 15px'} gap={'8px'}>
            <Button autoFocus color={'secondary'} onClick={() => setOpenDialog(false)}>
              انصراف
            </Button>
            <Button variant={'contained'} type="submit">{mode === 'Insert' ? 'ثبت' : 'ویرایش'}</Button>
          </Box>
        </DialogActions>
      </form>
    </Dialog>
  );
  
};

export default DialogShop;