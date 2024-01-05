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
import {apis} from '@/app/modules/product/core/service';
import {useFormik} from 'formik';
import * as yup from 'yup';
import {toast} from 'react-toastify';
import Typography from '@mui/material/Typography';
import IconButton from '@mui/material/IconButton';
import {IProduct} from '@/app/modules/product/core/model/product.ts';
import Grid from '@mui/material/Grid';
import FormControl from '@mui/material/FormControl';
import InputLabel from '@mui/material/InputLabel';
import Select from '@mui/material/Select';
import MenuItem from '@mui/material/MenuItem';
import {IProductOption} from '@/app/modules/product/core/model/productOption.ts';
import CloseIcon from '@mui/icons-material/Close';
import Tab from '@mui/material/Tab';
import ProductTab from '@/app/modules/product/pages/components/ProductTab.tsx';
import {TabList} from '@/app/modules/product/core/styled';

type Props = {
  open: boolean,
  setOpenDialog: Dispatch<SetStateAction<boolean>>,
  mode: 'Insert' | 'Update',
  selectedItem: IProduct,
  productsType: IProductOption[],
  productsBrand: IProductOption[],
  onChange: () => void,
}

const validationSchema = yup.object({
  itemCode: yup
    .string(),
  name: yup
    .string()
    .min(5, 'نام محصول باید حداقل 5 کاراکتر باشد')
    .required('وارد کردن نام محصول الزامی است'),
  fk_PBrand: yup
    .number()
    .required('انتخاب کردن مشخصه محصول برند الزامی است'),
  fk_PType: yup
    .number()
    .required('انتخاب کردن مشخصه محصول برند الزامی است'),
  fk_Temp: yup
    .number(),
  barcode: yup
    .string()
    .required('وارد کردن بارکد الزامی است'),
  discart: yup
    .number()
    .nullable()
    .required('مشخص کردن تخفیف الزامی است'),
  realCost: yup
    .number()
    .required('مشخص کردن قیمت الزامی است'),
  description: yup
    .string()
    .min(5, 'توضیحات باید حداقل 5 کاراکتر باشد')
    .required('وارد کردن توضیحات الزامی است'),
  item1: yup
    .string(),
  item2: yup
    .string(),
  item3: yup
    .string(),
  item4: yup
    .string(),
  item5: yup
    .string(),
  item6: yup
    .string(),
  item7: yup
    .string(),
  item8: yup
    .string(),
  item9: yup
    .string(),
  item10: yup
    .string(),
  state: yup
    .boolean()
});
const DialogProduct: FC<Props> = ({open, setOpenDialog, mode, selectedItem, productsType, productsBrand, onChange}) => {
  const [indexTab, setIndexTab] = useState(0);
  
  // ------------------------- mutation --------------------------------
  const {mutate: createProduct} = useMutation(apis.products.create);
  const {mutate: editProduct} = useMutation(apis.products.edit);
  
  // ------------------------- method --------------------------------
  const formik = useFormik({
    initialValues: {...selectedItem},
    validationSchema: validationSchema,
    onSubmit: (values) => {
      if (mode === 'Insert') {
        createProduct({...values} as IProduct, {
          onSuccess: (res) => {
            if (res) {
              toast.success(` برند${values.name} با موفقیت ثبت شد `);
              onChange();
            }
          }
        });
      } else {
        editProduct({...values} as IProduct, {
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
  
  const handleChange = (_event: SyntheticEvent, newValue: number) => {
    setIndexTab(newValue);
  };
  
  // ------------------------- useEffects --------------------------------
  useEffect(() => {
    formik.setValues(selectedItem);
  }, [selectedItem]);
  
  // ------------------------- dom --------------------------------
  return (
    <Dialog
      sx={{'& .MuiDialog-paper': {width: '50%'}}}
      maxWidth="md"
      onClose={() => setOpenDialog(false)}
      open={open}
    >
      <DialogTitle>
        <Box display={'flex'} alignItems={'center'} justifyContent={'space-between'}>
          <Typography variant={'button'}>
            {mode === 'Insert' ? 'افزودن محصول جدید' : 'ویرایش محصول'}
          </Typography>
          <IconButton
            sx={{width: '18px', height: '18px', marginLeft: '5px'}}
            onClick={() => setOpenDialog(false)}
          >
            <CloseIcon/>
          </IconButton>
        </Box>
      </DialogTitle>
      <DialogContent dividers>
        <TabList
          value={indexTab}
          onChange={handleChange}
          
          aria-label="secondary tabs example"
        >
          <Tab disableRipple value={0} label="مشخصات"/>
          <Tab disableRipple value={1} label="افزودن آپشن"/>
        </TabList>
        <form onSubmit={formik.handleSubmit}>
          <ProductTab value={indexTab} index={0}>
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
                <Box margin={'0 auto 1rem'}>
                  <TextField
                    id="discart"
                    color="secondary"
                    variant="outlined"
                    label="تخفیف"
                    name="discart"
                    value={formik.values.discart}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    error={formik.touched.discart && Boolean(formik.errors.discart)}
                    helperText={formik.touched.discart && formik.errors.discart}/>
                </Box>
              </Grid>
              <Grid item xs={6}>
                <Box margin={'0 auto 1rem'}>
                  <TextField
                    id="realCost"
                    color="secondary"
                    variant="outlined"
                    label="قیمت"
                    name="realCost"
                    value={formik.values.realCost}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    error={formik.touched.realCost && Boolean(formik.errors.realCost)}
                    helperText={formik.touched.realCost && formik.errors.realCost}/>
                </Box>
              </Grid>
              <Grid item xs={6}>
                <Box margin={'0 auto 1rem'}>
                  <FormControl fullWidth>
                    <InputLabel id="Fk-Brand-label">مشخصه محصول برند</InputLabel>
                    <Select
                      id="fk_PBrand"
                      label="مشخصه محصول برند"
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
                </Box>
              </Grid>
              <Grid item xs={6}>
                <Box margin={'0 auto 1rem'}>
                  <FormControl fullWidth>
                    <InputLabel id="Fk-Brand-label">مشخصه نوع محصول</InputLabel>
                    <Select
                      id="fk_PType"
                      label="مشخصه نوع محصول"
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
                </Box>
              </Grid>
              {mode === 'Insert' && (
                <>
                  <Grid item xs={6}>
                    <Box margin={'0 auto 1rem'}>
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
                </>
              )}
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
            <Grid container my={'10px'} spacing={2}>
              <Grid item xs={6}>
                <Box margin={'0 auto 1rem'}>
                  <TextField
                    id="item1"
                    color="secondary"
                    variant="outlined"
                    label="آپشن اضافه 1"
                    name="item1"
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    error={formik.touched.item1 && Boolean(formik.errors.item1)}
                    helperText={formik.touched.item1 && formik.errors.item1}/>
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
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    error={formik.touched.item2 && Boolean(formik.errors.item2)}
                    helperText={formik.touched.item2 && formik.errors.item2}/>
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
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    error={formik.touched.item3 && Boolean(formik.errors.item3)}
                    helperText={formik.touched.item3 && formik.errors.item3}/>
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
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    error={formik.touched.item4 && Boolean(formik.errors.item4)}
                    helperText={formik.touched.item4 && formik.errors.item4}/>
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
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    error={formik.touched.item5 && Boolean(formik.errors.item5)}
                    helperText={formik.touched.item5 && formik.errors.item5}/>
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
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    error={formik.touched.item6 && Boolean(formik.errors.item6)}
                    helperText={formik.touched.item6 && formik.errors.item6}/>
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
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    error={formik.touched.item7 && Boolean(formik.errors.item7)}
                    helperText={formik.touched.item7 && formik.errors.item7}/>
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
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    error={formik.touched.item8 && Boolean(formik.errors.item8)}
                    helperText={formik.touched.item8 && formik.errors.item8}/>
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
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    error={formik.touched.item9 && Boolean(formik.errors.item9)}
                    helperText={formik.touched.item9 && formik.errors.item9}/>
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
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    error={formik.touched.item10 && Boolean(formik.errors.item10)}
                    helperText={formik.touched.item10 && formik.errors.item10}/>
                </Box>
              </Grid>
            </Grid>
          </ProductTab>
        </form>
      </DialogContent>
      <DialogActions>
        <Button autoFocus onClick={() => setOpenDialog(false)}>
          انصراف
        </Button>
        <Button type="submit">{mode === 'Insert' ? 'ثبت' : 'ویرایش'}</Button>
      </DialogActions>
    </Dialog>
  );
};

export default DialogProduct;
