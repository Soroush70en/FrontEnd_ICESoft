import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import FormLabel from '@mui/material/FormLabel';
import Switch from '@mui/material/Switch';
import DialogActions from '@mui/material/DialogActions';
import Button from '@mui/material/Button';
import {Dispatch, FC, SetStateAction, useEffect} from 'react';
import {useMutation} from '@tanstack/react-query';
import {apis} from '@/app/modules/brands/core/service';
import {useFormik} from 'formik';
import {IBrand} from '@/app/modules/brands/core/model/brand.ts';
import {toast} from 'react-toastify';
import Typography from '@mui/material/Typography';
import {validationSchemaBrand} from '@/app/modules/brands/core/content/brand.ts';
import Grid from '@mui/material/Grid';

type Props = {
  open: boolean,
  setOpenDialog: Dispatch<SetStateAction<boolean>>,
  mode: 'Insert' | 'Update',
  selectedItem: IBrand,
  onChange: () => void,
}
const DialogBrand: FC<Props> = ({open, setOpenDialog, mode, selectedItem, onChange}) => {
  
  // ------------------------- apisMethods --------------------------------
  const {mutate: createBrand} = useMutation(apis.brands.create);
  const {mutate: editBrand} = useMutation(apis.brands.edit);
  
  // ------------------------- method --------------------------------
  const formik = useFormik({
    initialValues: {...selectedItem},
    validationSchema: validationSchemaBrand,
    onSubmit: (values) => {
      if (mode === 'Insert') {
        createBrand({...values} as IBrand, {
          onSuccess: (res) => {
            if (res) {
              toast.success(` برند${values.title} با موفقیت ثبت شد `);
              onChange();
            }
          }
        });
      } else {
        editBrand({...values} as IBrand, {
          onSuccess: (res) => {
            if (res) {
              toast.success(` برند${values.title} با موفقیت بروزرسانی شد `);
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
            {mode === 'Insert' ? 'افزودن برند جدید' : 'ویرایش برند'}
          </Typography>
        </Box>
      </DialogTitle>
      <form onSubmit={formik.handleSubmit}>
        <DialogContent dividers>
          <Grid container alignItems={'center'} spacing={'20px'}>
            <Grid item xs={12} display={'flex'} gap={'20px'}>
              <Grid item xs={12} md={6}>
                {mode === 'Insert' && (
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
                )}
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  id="title"
                  color="secondary"
                  variant="outlined"
                  label="عنوان برند"
                  name="title"
                  value={formik.values.title}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  error={formik.touched.title && Boolean(formik.errors.title)}
                  helperText={formik.touched.title && formik.errors.title}/>
              </Grid>
            </Grid>
            <Grid item xs={12}>
              <TextField
                id="description"
                color="secondary"
                variant="outlined"
                multiline
                label="حوزه خدمات"
                name="description"
                rows={3}
                value={formik.values.description}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={formik.touched.description && Boolean(formik.errors.description)}
                helperText={formik.touched.description && formik.errors.description}/>
            </Grid>
            <Grid item xs={12} md={6}>
              <FormLabel>وضعیت</FormLabel>
              <Switch
                defaultChecked
                name="state"
                value={formik.values.state}
                onChange={formik.handleChange}/>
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

export default DialogBrand;