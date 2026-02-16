import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import FormLabel from '@mui/material/FormLabel';
import Switch from '@mui/material/Switch';
import DialogActions from '@mui/material/DialogActions';
import Button from '@mui/material/Button';
import {Dispatch, FC, SetStateAction, SyntheticEvent, useEffect, useState} from 'react';
import {useMutation} from '@tanstack/react-query';
import {apis} from '@/app/modules/products/core/service';
import {useFormik} from 'formik';
import {toast} from 'react-toastify';
import Typography from '@mui/material/Typography';
import {IProduct} from '@/app/modules/products/core/model/product.ts';
import Grid from '@mui/material/Grid';
import FormControl from '@mui/material/FormControl';
import InputLabel from '@mui/material/InputLabel';
import Select from '@mui/material/Select';
import MenuItem from '@mui/material/MenuItem';
import {IProductOption} from '@/app/modules/products/core/model/productOption.ts';
import Tab from '@mui/material/Tab';
import ProductTab from '@/app/modules/products/core/components/ProductTab.tsx';
import {TabList} from '@/app/modules/products/core/styled';
import {validationSchemaProduct} from '@/app/modules/products/core/content/product.ts';

type Props = {
  open: boolean,
  setOpenDialog: Dispatch<SetStateAction<boolean>>,
  selectedItem: IProduct,
  productsType: IProductOption[],
  productsBrand: IProductOption[],
  onChange: () => void,
}
const DialogProduct: FC<Props> = ({open, setOpenDialog, selectedItem, productsType, productsBrand, onChange}) => {
  const [indexTab, setIndexTab] = useState(0);
  
  // ------------------------- apisMethods --------------------------------
  const {mutate: createProduct} = useMutation(apis.products.create);
  // const {mutate: editProduct} = useMutation(apis.products.edit);
  
  // ------------------------- method --------------------------------
  const formik = useFormik({
    initialValues: {...selectedItem},
    validationSchema: validationSchemaProduct,
    onSubmit: (values) => {
      createProduct({...values} as IProduct, {
        onSuccess: (res) => {
          if (res) {
            toast.success(` محصول${values.productName} با موفقیت ثبت شد `);
            onChange();
          }
        }
      });
    }
  });
  const handleChange = (_event: SyntheticEvent, newValue: number) => {
    setIndexTab(newValue);
  };
  
  // ------------------------- useEffects --------------------------------
  useEffect(() => {
    formik.setValues(selectedItem);
  }, [selectedItem]);
  
  // ------------------------- dom --------------------------------
  return (
    <>
      <Dialog
        sx={{'& .MuiDialog-paper': {width: '40%', minWidth: '400px'}}}
        maxWidth="md"
        open={open}
      >
        <DialogTitle>
          <Box display={'flex'} alignItems={'center'} justifyContent={'space-between'}>
            <Typography variant={'button'}>
              {'افزودن محصول جدید'}
            </Typography>
          </Box>
        </DialogTitle>
        <form onSubmit={formik.handleSubmit}>
          <DialogContent dividers>
            <TabList
              value={indexTab}
              onChange={handleChange}
              aria-label="secondary tabs example"
            >
              <Tab disableRipple value={0} label="مشخصات"/>
              <Tab disableRipple value={1} label="افزودن آپشن"/>
            </TabList>
            
            <ProductTab value={indexTab} index={0}>
              <Grid container alignItems={'center'} spacing={'20px'} my={'10px'}>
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
                {/* <Grid item xs={6}>*/}
                {/*  <Box margin={'0 auto 1rem'}>*/}
                {/*    <TextField*/}
                {/*      id="discart"*/}
                {/*      color="secondary"*/}
                {/*      variant="outlined"*/}
                {/*      label="تخفیف"*/}
                {/*      name="discart"*/}
                {/*      value={formik.values.discart}*/}
                {/*      onChange={formik.handleChange}*/}
                {/*      onBlur={formik.handleBlur}*/}
                {/*      error={formik.touched.discart && Boolean(formik.errors.discart)}*/}
                {/*      helperText={formik.touched.discart && formik.errors.discart}/>*/}
                {/*  </Box>*/}
                {/* </Grid>*/}
                {/* <Grid item xs={6}>*/}
                {/*  <Box margin={'0 auto 1rem'}>*/}
                {/*    <TextField*/}
                {/*      id="realCost"*/}
                {/*      color="secondary"*/}
                {/*      variant="outlined"*/}
                {/*      label="قیمت"*/}
                {/*      name="realCost"*/}
                {/*      value={formik.values.realCost}*/}
                {/*      onChange={formik.handleChange}*/}
                {/*      onBlur={formik.handleBlur}*/}
                {/*      error={formik.touched.realCost && Boolean(formik.errors.realCost)}*/}
                {/*      helperText={formik.touched.realCost && formik.errors.realCost}/>*/}
                {/*  </Box>*/}
                {/* </Grid>*/}
                
                <Grid item xs={12} display={'flex'} gap={'20px'}>
                  <Grid item xs={12} md={6}>
                    <FormControl fullWidth>
                      <InputLabel id="Fk-Brand-label"> محصول سازمان/فروشگاه</InputLabel>
                      <Select
                        id="fk_PBrand"
                        label="مشتری"
                        name="fk_PBrand"
                        value={formik.values.fk_PBrand}
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                        error={formik.touched.fk_PBrand && Boolean(formik.errors.fk_PBrand)}
                      >
                        {productsBrand.map((item) => (
                          <MenuItem value={item.pkId} key={item.pkId}>{item.title}</MenuItem>
                        ))}
                      </Select>
                    </FormControl>
                  </Grid>
                  <Grid item xs={12} md={6}>
                    <FormControl fullWidth>
                      <InputLabel id="Fk-Brand-label"> نوع محصول</InputLabel>
                      <Select
                        id="fk_PType"
                        label=" نوع محصول"
                        name="fk_PType"
                        value={formik.values.fk_PType}
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                        error={formik.touched.fk_PType && Boolean(formik.errors.fk_PType)}
                      >
                        {productsType.map((item) => (
                          <MenuItem value={item.pkId} key={item.pkId}>{item.title}</MenuItem>
                        ))}
                      </Select>
                    </FormControl>
                  </Grid>
                </Grid>
                <Grid item xs={12} display={'flex'} gap={'20px'}>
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
            </ProductTab>
            <ProductTab value={indexTab} index={1}>
              <Grid container alignItems={'center'} spacing={'20px'} my={'10px'}>
                <Grid item xs={12} display={'flex'} gap={'20px'}>
                  <Grid item xs={12} md={6}>
                    <TextField
                      id="item1"
                      color="secondary"
                      variant="outlined"
                      label="آپشن اضافه 1"
                      name="item1"
                      value={formik.values.item1}
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}/>
                  </Grid>
                  <Grid item xs={12} md={6}>
                    <TextField
                      id="item2"
                      color="secondary"
                      variant="outlined"
                      label="آپشن اضافه 2"
                      name="item2"
                      value={formik.values.item2}
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}/>
                  </Grid>
                </Grid>
                <Grid item xs={12} display={'flex'} gap={'20px'}>
                  <Grid item xs={12} md={6}>
                    <TextField
                      id="item3"
                      color="secondary"
                      variant="outlined"
                      label="آپشن اضافه 3"
                      name="item3"
                      value={formik.values.item3}
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}/>
                  </Grid>
                  <Grid item xs={12} md={6}>
                    <TextField
                      id="item4"
                      color="secondary"
                      variant="outlined"
                      label="آپشن اضافه 4"
                      name="item4"
                      value={formik.values.item4}
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}/>
                  </Grid>
                </Grid>
                <Grid item xs={12} display={'flex'} gap={'20px'}>
                  <Grid item xs={12} md={6}>
                    <TextField
                      id="item5"
                      color="secondary"
                      variant="outlined"
                      label="آپشن اضافه 5"
                      name="item5"
                      value={formik.values.item5}
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}/>
                  </Grid>
                  <Grid item xs={12} md={6}>
                    <TextField
                      id="item6"
                      color="secondary"
                      variant="outlined"
                      label="آپشن اضافه 6"
                      name="item6"
                      value={formik.values.item6}
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}/>
                  </Grid>
                </Grid>
                <Grid item xs={12} display={'flex'} gap={'20px'}>
                  <Grid item xs={12} md={6}>
                    <TextField
                      id="item7"
                      color="secondary"
                      variant="outlined"
                      label="آپشن اضافه 7"
                      name="item7"
                      value={formik.values.item7}
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}/>
                  </Grid>
                  <Grid item xs={12} md={6}>
                    <TextField
                      id="item8"
                      color="secondary"
                      variant="outlined"
                      label="آپشن اضافه 8"
                      name="item8"
                      value={formik.values.item8}
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}/>
                  </Grid>
                </Grid>
                <Grid item xs={12} display={'flex'} gap={'20px'}>
                  <Grid item xs={12} md={6}>
                    <TextField
                      id="item9"
                      color="secondary"
                      variant="outlined"
                      label="آپشن اضافه 9"
                      name="item9"
                      value={formik.values.item9}
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}/>
                  </Grid>
                  <Grid item xs={12} md={6}>
                    <TextField
                      id="item10"
                      color="secondary"
                      variant="outlined"
                      label="آپشن اضافه 10"
                      name="item10"
                      value={formik.values.item10}
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}/>
                  </Grid>
                </Grid>
                <Grid item xs={12} display={'flex'} gap={'20px'}>
                  <Grid item xs={12} md={6}>
                  </Grid>
                  <Grid item xs={12} md={6}>
                  </Grid>
                </Grid>
                <Grid item xs={12} display={'flex'} gap={'20px'}>
                  <Grid item xs={12} md={6}>
                  </Grid>
                  <Grid item xs={12} md={6}>
                  </Grid>
                </Grid>
              </Grid>
            </ProductTab>
          </DialogContent>
          <DialogActions>
            <Box display={'flex'} alignItems={'center'} p={'8px 15px'} gap={'8px'}>
              <Button autoFocus color={'secondary'} onClick={() => setOpenDialog(false)}>
                انصراف
              </Button>
              <Button variant={'contained'} type="submit">{'ثبت'}</Button>
            </Box>
          </DialogActions>
        </form>
      </Dialog>
    </>
  );
};

export default DialogProduct;
