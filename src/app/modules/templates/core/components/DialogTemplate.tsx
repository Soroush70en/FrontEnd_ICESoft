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
import IconButton from '@mui/material/IconButton';
import CloseIcon from '@mui/icons-material/Close';
import {validationSchemaEPaper} from '@/app/modules/e-papers/core/content';
import FormControl from '@mui/material/FormControl';
import InputLabel from '@mui/material/InputLabel';
import Select from '@mui/material/Select';
import MenuItem from '@mui/material/MenuItem';
import {LoadingContext} from '@/core/context/Loading.tsx';
import {IProduct} from '@/app/modules/products/core/model/product.ts';
import {IAP} from '@/app/modules/access-points/core/model';

type Props = {
  open: boolean,
  setOpenDialog: Dispatch<SetStateAction<boolean>>,
  mode: 'Insert' | 'Update',
  selectedItem: IEPaper,
  products: IProduct[],
  aps: IAP[],
  onChange: () => void,
}
const DialogTemplate: FC<Props> = ({
  open, setOpenDialog, mode, selectedItem, products, aps, onChange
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
              toast.success(` برند${values.name} با موفقیت ثبت شد `);
              onChange();
              setLoading(false);
            }
          }
        });
      } else {
        editEPaper({...values} as IEPaper, {
          onSuccess: (res) => {
            if (res) {
              toast.success(` برند${values.name} با موفقیت بروزرسانی شد `);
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
      onClose={() => setOpenDialog(false)}
      open={open}
    >
      <DialogTitle>
        <Box display={'flex'} alignItems={'center'} justifyContent={'space-between'}>
          <Typography variant={'button'}>
            {mode === 'Insert' ? 'افزودن برند جدید' : 'ویرایش برند'}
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
          {mode === 'Insert' && (
            <>
              <Box display="flex" width={'80%'} margin={'0 auto 1rem'}>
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
              <Box display="flex" width={'80%'} margin={'0 auto 1rem'}>
                <TextField
                  id="tagId"
                  color="secondary"
                  variant="outlined"
                  label="مشخصه دستگاه"
                  name="tagId"
                  value={formik.values.tagId}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  error={formik.touched.tagId && Boolean(formik.errors.tagId)}
                  helperText={formik.touched.tagId && formik.errors.tagId}/>
              </Box>
            </>
          )}
            
          <Box display="flex" width={'80%'} margin={'0 auto 1rem'}>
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
          </Box>
            
          <Box display="flex" width={'80%'} margin={'0 auto 1rem'}>
            <FormControl fullWidth>
              <InputLabel id="Fk-Brand-label">مشخصه محصول</InputLabel>
              <Select
                id="fk_Product"
                label="مشخصه محصول"
                name="fk_Product"
                value={formik.values?.fk_Product}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={formik.touched?.fk_Product && Boolean(formik.errors?.fk_Product)}
              >
                {products.map((item, index) => (
                  <MenuItem value={item.pkId} key={index}>{item.name}</MenuItem>
                ))}
              </Select>
            </FormControl>
          </Box>
          <Box display="flex" width={'80%'} margin={'0 auto 1rem'}>
            <FormControl fullWidth>
              <InputLabel id="Fk-Brand-label">مشخصه نقطه دسترسی</InputLabel>
              <Select
                id="fk_AP"
                label="مشخصه نقطه دسترسی"
                name="fk_AP"
                value={formik.values?.fk_AP}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={formik.touched?.fk_AP && Boolean(formik.errors?.fk_AP)}
              >
                {aps.map((item, index) => (
                  <MenuItem value={item.pkId} key={index}>{item.name}</MenuItem>
                ))}
              </Select>
            </FormControl>
          </Box>
          {/* <Box display="flex" width={'80%'} margin={'0 auto 1rem'}>*/}
          {/*  <FormControl fullWidth>*/}
          {/*    <InputLabel id="Fk-Brand-label">مشخصه تمپلیت</InputLabel>*/}
          {/*    <Select*/}
          {/*      id="fk_Template"*/}
          {/*      label="مشخصه تمپلیت"*/}
          {/*      name="fk_Template"*/}
          {/*      value={formik.values.fk_Template}*/}
          {/*      onChange={formik.handleChange}*/}
          {/*      onBlur={formik.handleBlur}*/}
          {/*      error={formik.touched.fk_Template && Boolean(formik.errors.fk_Template)}*/}
          {/*    >*/}
          {/*      {brands.map((item) => (*/}
          {/*        <MenuItem value={item.pkId} key={item.pkId}>{item.title}</MenuItem>*/}
          {/*      ))}*/}
          {/*    </Select>*/}
          {/*  </FormControl>*/}
          {/* </Box>*/}
          <Box display="flex" width={'80%'} margin={'0 auto 1rem'}>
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
          </Box>
          <Box display="flex" width={'80%'} margin={'0 auto 1rem'} gap={'5px'}>
            <FormLabel>وضعیت</FormLabel>
            <Switch
              defaultChecked
              name="state"
              value={formik.values.state}
              onChange={formik.handleChange}/>
          </Box>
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

export default DialogTemplate;