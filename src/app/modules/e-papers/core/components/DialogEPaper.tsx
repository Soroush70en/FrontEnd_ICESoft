import {Dispatch, FC, SetStateAction, useContext, useEffect} from 'react';
import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import FormLabel from '@mui/material/FormLabel';
import Switch from '@mui/material/Switch';
import DialogActions from '@mui/material/DialogActions';
import Button from '@mui/material/Button';
import {useMutation} from '@tanstack/react-query';
import {apis} from '@/app/modules/e-papers/core/service';
// import {apis} from '@/app/modules/e-papers/core/service';
import {useFormik} from 'formik';
import {IEPaper} from '@/app/modules/e-papers/core/model';
import {toast} from 'react-toastify';
import Typography from '@mui/material/Typography';
import {validationSchemaEPaper} from '@/app/modules/e-papers/core/content';
import FormControl from '@mui/material/FormControl';
import InputLabel from '@mui/material/InputLabel';
import Select from '@mui/material/Select';
import MenuItem from '@mui/material/MenuItem';
import {LoadingContext} from '@/core/context/Loading.tsx';
import {IProduct} from '@/app/modules/products/core/model/product.ts';
import {IAP} from '@/app/modules/access-points/core/model';
import {ITemplate} from '@/app/modules/templates/core/model';
import Grid from '@mui/material/Grid';
import {IShop} from '@/app/modules/brands/core/model/shop.ts';

type Props = {
  open: boolean,
  setOpenDialog: Dispatch<SetStateAction<boolean>>,
  mode: 'Insert' | 'Update',
  selectedItem: IEPaper,
  shops: IShop[],
  products: IProduct[],
  aps: IAP[],
  templates: ITemplate[],
  onChange: () => void,
}
const DialogEPaper: FC<Props> = ({
  open, setOpenDialog, mode, selectedItem, shops, products, aps, templates, onChange
}) =>
{
  // ------------------- variables --------------------
  const {setLoading} = useContext(LoadingContext);
  // ------------------------- apisMethods --------------------------------
  const {mutate: createEPaper} = useMutation(apis.ePapers.create);
  const {mutate: editEPaper} = useMutation(apis.ePapers.edit);
    
  // const {mutate: getAps} = useMutation(apis.ePapers.edit);
  // ------------------------- method --------------------------------
  const formik = useFormik({
    initialValues: {...selectedItem},
    validationSchema: validationSchemaEPaper,
    onSubmit: (values) => {
      if (mode === 'Insert') {
        setLoading(true);
        createEPaper({...values} as IEPaper, {
          onSuccess: (res) => {
            if (res) {
              toast.success(` کاغذ دیجیتال${values.name} با موفقیت ثبت شد `);
              onChange();
              setLoading(false);
            }
          }
        });
      } else {
        editEPaper({...values} as IEPaper, {
          onSuccess: (res) => {
            if (res) {
              toast.success(` کاغذ دیجیتال${values.name} با موفقیت بروزرسانی شد `);
              onChange();
              setLoading(false);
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
            {mode === 'Insert' ? 'افزودن کاغذ دیجیتال جدید' : 'ویرایش کاغذ دیجیتال'}
          </Typography>
        </Box>
      </DialogTitle>
      <form onSubmit={formik.handleSubmit}>
        <DialogContent dividers>
          <Grid container alignItems={'center'} spacing={'20px'}>
            {mode === 'Insert' && (
              <>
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
                    <TextField
                      id="tagId"
                      color="secondary"
                      variant="outlined"
                      label=" دستگاه"
                      name="tagId"
                      value={formik.values.tagId}
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                      error={!formik.values.tagId}
                      helperText={formik.values.tagId ? '' : 'وارد کردن  دستگاه الزامی است'}/>
                  </Grid>
                </Grid>
              </>
            )}
            <Grid item xs={12} display={'flex'} gap={'20px'}>
              <Grid item xs={12} md={6}>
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
              <Grid item xs={12} md={6}>
                <FormControl fullWidth>
                  <InputLabel id="Fk-Brand-label">فروشگاه ها</InputLabel>
                  <Select
                    id="fk_Shop"
                    label="فروشگاه ها"
                    name="fk_Shop"
                    value={formik.values.fk_Shop}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    error={formik.touched.fk_Shop && Boolean(formik.errors.fk_Shop)}
                  >
                    {shops.map((item, index) => (
                      <MenuItem value={item.pkId} key={index}>{item.name}</MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Grid>
              
            </Grid>
            <Grid item xs={12} display={'flex'} gap={'20px'}>
              <Grid item xs={12} md={6}>
                <FormControl fullWidth>
                  <InputLabel id="Fk-Brand-label">محصول</InputLabel>
                  <Select
                    id="fk_ProductShop"
                    label=" محصول"
                    name="fk_ProductShop"
                    value={formik.values?.fk_ProductShop}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    error={formik.touched?.fk_ProductShop && Boolean(formik.errors?.fk_ProductShop)}
                  >
                    {products.filter((item) => item.shopId === formik.values.fk_Shop).map((item, index) => (
                      <MenuItem value={item.pkId} key={index}>{item.productName}</MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Grid>
              <Grid item xs={12} md={6}>
                <FormControl fullWidth>
                  <InputLabel id="Fk-Brand-label"> نقطه دسترسی</InputLabel>
                  <Select
                    id="fk_AP"
                    label=" نقطه دسترسی"
                    name="fk_AP"
                    value={formik.values.fk_AP}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    error={formik.touched.fk_AP && Boolean(formik.errors.fk_AP)}
                  >
                    {aps.map((item, index) => (
                      <MenuItem value={item.pkId} key={index}>{item.name}</MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Grid>
            </Grid>
            <Grid item xs={12} display={'flex'} gap={'20px'}>
                
              <Grid item xs={12} md={6}>
                <FormControl fullWidth>
                  <InputLabel id="Fk-Brand-label"> تمپلیت</InputLabel>
                  <Select
                    id="fk_Template"
                    label=" تمپلیت"
                    name="fk_Template"
                    value={formik.values.fk_Template}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    error={formik.touched.fk_Template && Boolean(formik.errors.fk_Template)}
                  >
                    {templates.map((item) => (
                      <MenuItem value={item.pkId} key={item.pkId}>{item.name}</MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  id="location"
                  color="secondary"
                  variant="outlined"
                  label="موقعیت دستگاه"
                  name="location"
                  value={formik.values.location}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  error={formik.touched.location && Boolean(formik.errors.location)}
                  helperText={formik.touched.location && formik.errors.location}/>
              </Grid>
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
            <Button variant={'contained'} type="submit">{mode === 'Insert' ? 'ثبت' : 'ویرایش'}</Button>
          </Box>
        </DialogActions>
      </form>
    </Dialog>
  );
}
;

export default DialogEPaper;