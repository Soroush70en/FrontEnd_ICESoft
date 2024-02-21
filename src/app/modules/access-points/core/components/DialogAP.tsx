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
import {useMutation} from '@tanstack/react-query';
import {apis} from '@/app/modules/access-points/core/service';
import {useFormik} from 'formik';
import {toast} from 'react-toastify';
import {IAP} from '@/app/modules/access-points/core/model';
import FormControl from '@mui/material/FormControl';
import InputLabel from '@mui/material/InputLabel';
import Select from '@mui/material/Select';
import MenuItem from '@mui/material/MenuItem';
import {IShop} from '@/app/modules/brands/core/model/shop.ts';
import {validationSchema} from '@/app/modules/access-points/core/content';
import Grid from '@mui/material/Grid';

type Props = {
  open: boolean,
  setOpenDialog: Dispatch<SetStateAction<boolean>>,
  mode: 'Insert' | 'Update',
  selectedItem: IAP,
  shops: IShop[],
  onChange: () => void,
}

const DialogAP: FC<Props> = ({open, setOpenDialog, mode, selectedItem, shops, onChange}) => {
  
  // ------------------------- apisMethods --------------------------------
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
      open={open}
    >
      <DialogTitle>
        <Box display={'flex'} alignItems={'center'} justifyContent={'space-between'}>
          <Typography variant={'button'}>
            {mode === 'Insert' ? 'افزودن نقطه دسترسی جدید' : 'ویرایش نقطه دسترسی'}
          </Typography>
        </Box>
      </DialogTitle>
      <form onSubmit={formik.handleSubmit}>
        <DialogContent dividers>
          <Grid container alignItems={'center'} spacing={'20px'}>
            <Grid item xs={12} display={'flex'} gap={'20px'}>
              {mode === 'Insert' && (
                <Grid item xs={12} md={6}>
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
              <Grid item xs={12} md={mode === 'Insert' ? 6 : 12}>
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
              </Grid>
            </Grid>
            <Grid item xs={12} display={'flex'} gap={'20px'}>
              <Grid item xs={12} md={6}>
                <FormControl fullWidth>
                  <InputLabel id="Fk-Brand-label"> شعبه</InputLabel>
                  <Select
                    id="fk_Shop"
                    label=" شعبه"
                    name="fk_Shop"
                    value={formik.values?.fk_Shop}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    error={formik.touched?.fk_Shop && Boolean(formik.errors?.fk_Shop)}
                  >
                    {shops.map((item, index) => (
                      <MenuItem value={item.pkId} key={index}>{item.name}</MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Grid>
              <Grid item xs={12} md={6}>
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
              </Grid>
            </Grid>
            
            <Grid item xs={12} display={'flex'} gap={'20px'}>
              <Grid item xs={12} md={6}>
                <TextField
                  id="storeCode"
                  color="secondary"
                  variant="outlined"
                  label="کد فروشگاه"
                  name="storeCode"
                  value={formik.values.storeCode}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  error={formik.touched.storeCode && Boolean(formik.errors.storeCode)}
                  helperText={formik.touched.storeCode && formik.errors.storeCode}/>
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  id="stationCode"
                  color="secondary"
                  variant="outlined"
                  label="کد ایستگاه"
                  name="stationCode"
                  value={formik.values.stationCode}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  error={formik.touched.stationCode && Boolean(formik.errors.stationCode)}
                  helperText={formik.touched.stationCode && formik.errors.stationCode}/>
              </Grid>
            </Grid>
            
            <Grid item xs={12} display={'flex'} gap={'20px'}>
              <Grid item xs={12} md={6}>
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
              </Grid>
              <Grid item xs={12} md={6}>
                <FormLabel>وضعیت</FormLabel>
                <Switch
                  defaultChecked={formik.values.state}
                  name="state"
                  value={formik.values.state}
                  onChange={formik.handleChange}/>
              </Grid>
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

export default DialogAP;