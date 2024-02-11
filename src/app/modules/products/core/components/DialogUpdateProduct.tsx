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
import IconButton from '@mui/material/IconButton';
import {IUpdateProductProfile} from '@/app/modules/products/core/model/product.ts';
import Grid from '@mui/material/Grid';
import CloseIcon from '@mui/icons-material/Close';
import {validationSchemaUpdateProduct} from '@/app/modules/products/core/content/product.ts';

type Props = {
  open: boolean,
  setOpenDialog: Dispatch<SetStateAction<boolean>>,
  selectedItem: IUpdateProductProfile,
  onChange: () => void,
}
const DialogUpdateProduct: FC<Props> = ({open, setOpenDialog, selectedItem, onChange}) => {
  
  // ------------------------- mutation --------------------------------
  const {mutate: editProduct} = useMutation(apis.products.edit);
  
  // ------------------------- method --------------------------------
  const formik = useFormik({
    initialValues: {...selectedItem},
    validationSchema: validationSchemaUpdateProduct,
    onSubmit: (values) => {
      editProduct({...values} as IUpdateProductProfile, {
        onSuccess: (res) => {
          if (res) {
            toast.success(` محصلول${values.name}با موفقیت بروزرسانی شد `);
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
        sx={{'& .MuiDialog-paper': {width: '50%'}}}
        maxWidth="md"
        onClose={() => setOpenDialog(false)}
        open={open}
      >
        <DialogTitle>
          <Box display={'flex'} alignItems={'center'} justifyContent={'space-between'}>
            <Typography variant={'button'}>
              {`ویرایش محصول${selectedItem.name}`}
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
            <Grid container my={'10px'} spacing={2}>
              <Grid item xs={6}>
                <Box margin={'0 auto 1rem'}>
                  <TextField
                    id="name"
                    color="secondary"
                    variant="outlined"
                    label="نام محصول"
                    name="name"
                    value={formik.values.name}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    error={formik.touched.name && Boolean(formik.errors.name)}
                    helperText={formik.touched.name && formik.errors.name}/>
                </Box>
              </Grid>
              <Grid item xs={6}>
                <Box margin={'0 auto 1rem'}>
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
                </Box>
              </Grid>
              <Grid item xs={6}>
                <Box margin={'0 auto 1rem'} gap={'5px'}>
                  <FormLabel>وضعیت</FormLabel>
                  <Switch
                    defaultChecked
                    name="state"
                    value={formik.values.state}
                    onChange={formik.handleChange}/>
                </Box>
              </Grid>
              <Grid item xs={12}>
                <Box margin={'0 auto 1rem'}>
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
              </Grid>
            </Grid>
          </DialogContent>
          <DialogActions>
            <Button autoFocus onClick={() => setOpenDialog(false)}>
              انصراف
            </Button>
            <Button type="submit">{'ویرایش'}</Button>
          </DialogActions>
        </form>
      </Dialog>
    </>
  );
};

export default DialogUpdateProduct;
