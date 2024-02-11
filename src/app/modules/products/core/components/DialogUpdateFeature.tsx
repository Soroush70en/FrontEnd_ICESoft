import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import DialogActions from '@mui/material/DialogActions';
import Button from '@mui/material/Button';
import {Dispatch, FC, SetStateAction, useEffect} from 'react';
import {useFormik} from 'formik';
import Typography from '@mui/material/Typography';
import IconButton from '@mui/material/IconButton';
import {IFeatureProduct, IUpdateFeatureProduct} from '@/app/modules/products/core/model/product.ts';
import Grid from '@mui/material/Grid';
import CloseIcon from '@mui/icons-material/Close';
import {validationSchemaFeatureProduct} from '@/app/modules/products/core/content/product.ts';
import {toast} from 'react-toastify';
import {apis} from '@/app/modules/products/core/service';
import {useMutation} from '@tanstack/react-query';

type Props = {
  open: boolean,
  setOpenDialog: Dispatch<SetStateAction<boolean>>,
  selectedItem: IFeatureProduct,
  onChange: () => void,
}
const DialogUpdateFeature: FC<Props> = ({open, setOpenDialog, selectedItem, onChange}) => {
  
  // ------------------------- mutation --------------------------------
  const {mutate: editProduct} = useMutation(apis.products.editFeature);
  
  // ------------------------- method --------------------------------
  const formik = useFormik({
    initialValues: {...selectedItem},
    validationSchema: validationSchemaFeatureProduct,
    onSubmit: (values) => {
      const payload: IUpdateFeatureProduct = {
        products: [{...values}]
      };
      editProduct(payload as IUpdateFeatureProduct, {
        onSuccess: (res) => {
          if (res) {
            toast.success(' محصلول با موفقیت بروزرسانی شد ');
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
              {`ویرایش محصول${selectedItem.barcode}`}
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
                <Box margin={'0 auto 1rem'}>
                  <TextField
                    id="item1"
                    color="secondary"
                    variant="outlined"
                    label="آپشن اضافه 1"
                    name="item1"
                    value={formik.values.item1}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}/>
                </Box>
              </Grid>
              <Grid item xs={6}>
                <Box margin={'0 auto 1rem'}>
                  <TextField
                    id="item2"
                    color="secondary"
                    variant="outlined"
                    label="آپشن اضافه 2"
                    name="item2"
                    value={formik.values.item2}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}/>
                </Box>
              </Grid>
              <Grid item xs={6}>
                <Box margin={'0 auto 1rem'}>
                  <TextField
                    id="item3"
                    color="secondary"
                    variant="outlined"
                    label="آپشن اضافه 3"
                    name="item3"
                    value={formik.values.item3}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}/>
                </Box>
              </Grid>
              <Grid item xs={6}>
                <Box margin={'0 auto 1rem'}>
                  <TextField
                    id="item4"
                    color="secondary"
                    variant="outlined"
                    label="آپشن اضافه 4"
                    name="item4"
                    value={formik.values.item4}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}/>
                </Box>
              </Grid>
              <Grid item xs={6}>
                <Box margin={'0 auto 1rem'}>
                  <TextField
                    id="item5"
                    color="secondary"
                    variant="outlined"
                    label="آپشن اضافه 5"
                    name="item5"
                    value={formik.values.item5}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}/>
                </Box>
              </Grid>
              <Grid item xs={6}>
                <Box margin={'0 auto 1rem'}>
                  <TextField
                    id="item6"
                    color="secondary"
                    variant="outlined"
                    label="آپشن اضافه 6"
                    name="item6"
                    value={formik.values.item6}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}/>
                </Box>
              </Grid>
              <Grid item xs={6}>
                <Box margin={'0 auto 1rem'}>
                  <TextField
                    id="item7"
                    color="secondary"
                    variant="outlined"
                    label="آپشن اضافه 7"
                    name="item7"
                    value={formik.values.item7}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}/>
                </Box>
              </Grid>
              <Grid item xs={6}>
                <Box margin={'0 auto 1rem'}>
                  <TextField
                    id="item8"
                    color="secondary"
                    variant="outlined"
                    label="آپشن اضافه 8"
                    name="item8"
                    value={formik.values.item8}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}/>
                </Box>
              </Grid>
              <Grid item xs={6}>
                <Box margin={'0 auto 1rem'}>
                  <TextField
                    id="item9"
                    color="secondary"
                    variant="outlined"
                    label="آپشن اضافه 9"
                    name="item9"
                    value={formik.values.item9}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}/>
                </Box>
              </Grid>
              <Grid item xs={6}>
                <Box margin={'0 auto 1rem'}>
                  <TextField
                    id="item10"
                    color="secondary"
                    variant="outlined"
                    label="آپشن اضافه 10"
                    name="item10"
                    value={formik.values.item10}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}/>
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

export default DialogUpdateFeature;
