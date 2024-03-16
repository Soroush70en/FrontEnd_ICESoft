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
import {apis} from '@/app/modules/products/core/service';
import {useFormik} from 'formik';
import {toast} from 'react-toastify';
import Typography from '@mui/material/Typography';
import {IUpdateProductProfile} from '@/app/modules/products/core/model/product.ts';
import Grid from '@mui/material/Grid';
import {validationSchemaUpdateProduct} from '@/app/modules/products/core/content/product.ts';

type Props = {
  open: boolean,
  setOpenDialog: Dispatch<SetStateAction<boolean>>,
  selectedItem: IUpdateProductProfile,
  onChange: () => void,
}
const DialogUpdateProduct: FC<Props> = ({open, setOpenDialog, selectedItem, onChange}) => {
  
  // ------------------------- apisMethods --------------------------------
  const {mutate: editProduct} = useMutation(apis.products.edit);
  
  // ------------------------- method --------------------------------
  const formik = useFormik({
    initialValues: {...selectedItem},
    validationSchema: validationSchemaUpdateProduct,
    onSubmit: (values) => {
      editProduct({...values} as IUpdateProductProfile, {
        onSuccess: (res) => {
          if (res) {
            toast.success(` محصلول${values.productName}با موفقیت بروزرسانی شد `);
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
  
  // ------------------------- dom --------------------------------
  return (
    <>
      <Dialog
        sx={{'& .MuiDialog-paper': {width: '30%', minWidth: '400px'}}}
        maxWidth="md"
        open={open}
      >
        <DialogTitle>
          <Box display={'flex'} alignItems={'center'} justifyContent={'space-between'}>
            <Typography variant={'button'}>
              {` ویرایش محصول ${selectedItem.productName}`}
            </Typography>
          </Box>
        </DialogTitle>
        <form onSubmit={formik.handleSubmit}>
          <DialogContent dividers>
            <Grid container alignItems={'center'} spacing={'20px'}>
              <Grid item xs={12} display={'flex'} gap={'20px'}>
                <Grid item xs={12} md={6}>
                  <TextField
                    id="productName"
                    color="secondary"
                    variant="outlined"
                    label="نام محصول"
                    name="productName"
                    value={formik.values.productName}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    error={formik.touched.productName && Boolean(formik.errors.productName)}
                    helperText={formik.touched.productName && formik.errors.productName}/>
                </Grid>
                <Grid item xs={12} md={6}>
                  <TextField
                    id="barcode"
                    color="secondary"
                    variant="outlined"
                    label="بارکد"
                    name="barcode"
                    value={formik.values.barcode}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    error={formik.touched.barcode && Boolean(formik.errors.barcode)}
                    helperText={formik.touched.barcode && formik.errors.barcode}/>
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
            </Grid>
          </DialogContent>
          <DialogActions>
            <Box display={'flex'} alignItems={'center'} p={'8px 15px'} gap={'8px'}>
              <Button autoFocus color={'secondary'} onClick={() => setOpenDialog(false)}>
                انصراف
              </Button>
              <Button variant={'contained'} type="submit">{'ویرایش'}</Button>
            </Box>
          </DialogActions>
        </form>
      </Dialog>
    </>
  );
};

export default DialogUpdateProduct;
