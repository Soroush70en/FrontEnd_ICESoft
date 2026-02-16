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
import {apis} from '@/app/modules/products/core/service';
import {IProductOption} from '@/app/modules/products/core/model/productOption.ts';
import {useMutation} from '@tanstack/react-query';
import {useFormik} from 'formik';
import {toast} from 'react-toastify';
import {validationSchemaProductOption} from '@/app/modules/products/core/content/productOption.ts';
import Grid from '@mui/material/Grid';

type Props = {
  open: boolean,
  setOpenDialog: Dispatch<SetStateAction<boolean>>,
  mode: 'Insert' | 'Update',
  pageName: 'productType' | 'productBrand',
  selectedItem: IProductOption,
  onChange: () => void,
}
const DialogProductOption: FC<Props> = ({open, setOpenDialog, mode, pageName, selectedItem, onChange}) => {
  
  // ------------------------- apisMethods --------------------------------
  const {mutate: createProductOption} = useMutation(pageName === 'productBrand' ? apis.productBrand.create : apis.productType.create);
  const {mutate: editProductOption} = useMutation(pageName === 'productBrand' ? apis.productBrand.edit : apis.productType.edit);
  
  // ------------------------- method --------------------------------
  const formik = useFormik({
    initialValues: {...selectedItem},
    validationSchema: validationSchemaProductOption,
    onSubmit: (values) => {
      if (mode === 'Insert') {
        createProductOption({...values} as IProductOption, {
          onSuccess: (res) => {
            if (res) {
              toast.success(` سازمان/فروشگاه${values.title} با موفقیت ثبت شد `);
              onChange();
            }
          }
        });
      } else {
        editProductOption({...values} as IProductOption, {
          onSuccess: (res) => {
            if (res) {
              toast.success(` سازمان/فروشگاه${values.title} با موفقیت بروزرسانی شد `);
              onChange();
            }
          }
        });
      }
    }
  });
  const setTitleDialog = () => {
    if (mode === 'Insert') {
      if (pageName === 'productType') {
        return 'ایجاد نوع جدید محصول';
      } else {
        return 'ایجاد سازمان/فروشگاه جدید محصول';
      }
    } else {
      if (pageName === 'productBrand') {
        return 'ویرایش محصول سازمان/فروشگاه';
      } else {
        return 'ویرایش نوع محصول';
      }
    }
  };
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
            {setTitleDialog()}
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
              <Grid item xs={12} md={6}>
                <TextField
                  id="title"
                  color="secondary"
                  variant="outlined"
                  label="عنوان"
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
                label="توضیحات"
                name="description"
                rows={3}
                value={formik.values.description}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={formik.touched.description && Boolean(formik.errors.description)}
                helperText={formik.touched.description && formik.errors.description}/>
            </Grid>
            <Grid item xs={12}>
              <FormLabel>وضعیت</FormLabel>
              <Switch
                defaultChecked={formik.values.state}
                name="state"
                value={formik.values.state}
                onChange={formik.handleChange}/>
            </Grid>
            <Grid item xs={12} display={'flex'} gap={'20px'}>
              <Grid item xs={12} md={6}>
              </Grid>
              <Grid item xs={12} md={6}>
              </Grid>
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

export default DialogProductOption;