import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import DialogActions from '@mui/material/DialogActions';
import Button from '@mui/material/Button';
import {Dispatch, FC, SetStateAction, useEffect} from 'react';
import {useMutation} from '@tanstack/react-query';
import {apis} from '@/app/modules/products/core/service';
import {useFormik} from 'formik';
import {toast} from 'react-toastify';
import Typography from '@mui/material/Typography';
import {ICostProduct} from '@/app/modules/products/core/model/product.ts';
import Grid from '@mui/material/Grid';
import {validationSchemaUpdateCostProduct} from '@/app/modules/products/core/content/updateProduct.ts';
import {changeToLocalString} from '@/core/helper';

type Props = {
  open: boolean,
  setOpenDialog: Dispatch<SetStateAction<boolean>>,
  selectedItem: ICostProduct,
  onChange: () => void,
}
const DialogUpdateCostProduct: FC<Props> = ({open, setOpenDialog, selectedItem, onChange}) => {
  
  // ------------------------- apisMethods --------------------------------
  const {mutate: editCostProductBarcode} = useMutation(apis.products.editCostProductBarcode);
  
  // ------------------------- method --------------------------------
  const formik = useFormik({
    initialValues: {...selectedItem},
    validationSchema: validationSchemaUpdateCostProduct,
    onSubmit: (values) => {
      const cost = values.realCost?.toString() ?? ''
      editCostProductBarcode({...values, realCost: +(cost.replaceAll(',', ''))} as ICostProduct, {
        onSuccess: (res) => {
          if (res) {
            toast.success('قیمت با موفقیت بروزرسانی شد ');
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
              {`ویرایش محصول${selectedItem.barcode}`}
            </Typography>
          </Box>
        </DialogTitle>
        <form onSubmit={formik.handleSubmit}>
          <DialogContent dividers>
            <Grid container alignItems={'center'} spacing={'20px'}>
              <Grid item xs={12} display={'flex'} gap={'20px'}>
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
                <Grid item xs={12} md={6}>
                  <TextField
                    id="realCost"
                    type={'number'}
                    color="secondary"
                    variant="outlined"
                    label="قیمت"
                    name="realCost"
                    value={formik.values.realCost}
                    onChange={(event) =>
                      formik.setFieldValue('realCost', (+changeToLocalString(event.target.value)).toLocaleString())}
                    onBlur={formik.handleBlur}
                    error={formik.touched.realCost && Boolean(formik.errors.realCost)}
                    helperText={formik.touched.realCost && formik.errors.realCost}/>
                </Grid>
              </Grid>
            </Grid>
          </DialogContent>
          <DialogActions>
            <Box display={'flex'} alignItems={'center'} p={'8px 15px'} gap={'8px'}>
              <Button autoFocus color={'secondary'} onClick={() => setOpenDialog(false)}>
                انصراف
              </Button>
              <Button variant={'contained'} type="submit">{'تایید'}</Button>
            </Box>
          </DialogActions>
        </form>
      </Dialog>
    </>
  );
};

export default DialogUpdateCostProduct;
