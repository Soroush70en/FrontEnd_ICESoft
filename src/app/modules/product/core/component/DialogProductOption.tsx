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
import IconButton from '@mui/material/IconButton';
import CloseIcon from '@mui/icons-material/Close';
import {apis} from '@/app/modules/product/core/service';
import {IProductOption} from '@/app/modules/product/core/model/productOption.ts';
import {useMutation} from '@tanstack/react-query';
import {useFormik} from 'formik';
import * as yup from 'yup';
import {toast} from 'react-toastify';

type Props = {
  open: boolean,
  setOpenDialog: Dispatch<SetStateAction<boolean>>,
  mode: 'Insert' | 'Update',
  pageName: 'productType' | 'productBrand',
  selectedItem: IProductOption,
  onChange: () => void,
}

const validationSchema = yup.object({
  itemCode: yup
    .string(),
  title: yup
    .string()
    .min(5, 'عنوان باید حداقل 5 کاراکتر باشد')
    .required('وارد کردن عنوان الزامی است'),
  description: yup
    .string()
    .min(5, 'توضیحات باید حداقل 5 کاراکتر باشد')
    .required('وارد کردن توضیحات الزامی است'),
  state: yup
    .boolean()
});
const DialogProductOption: FC<Props> = ({open, setOpenDialog, mode, pageName, selectedItem, onChange}) => {
  
  // ------------------------- mutation --------------------------------
  const {mutate: createProductOption} = useMutation(pageName === 'productBrand' ? apis.productBrand.create : apis.productType.create);
  const {mutate: editProductOption} = useMutation(pageName === 'productBrand' ? apis.productBrand.edit : apis.productType.edit);
  
  // ------------------------- method --------------------------------
  const formik = useFormik({
    initialValues: {...selectedItem},
    validationSchema: validationSchema,
    onSubmit: (values) => {
      if (mode === 'Insert') {
        createProductOption({...values} as IProductOption, {
          onSuccess: (res) => {
            if (res) {
              toast.success(` برند${values.title} با موفقیت ثبت شد `);
              onChange();
            }
          }
        });
      } else {
        editProductOption({...values} as IProductOption, {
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
  const setTitleDialog = () => {
    if (mode === 'Insert') {
      if (pageName === 'productType') {
        return 'ایجاد نوع جدید محصول';
      } else {
        return 'ایجاد برند جدید محصول';
      }
    } else {
      if (pageName === 'productBrand') {
        return 'ویرایش محصول برند';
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
      onClose={() => setOpenDialog(false)}
      open={open}
    >
      <DialogTitle>
        <Box display={'flex'} alignItems={'center'} justifyContent={'space-between'}>
          <Typography variant={'button'}>
            {setTitleDialog()}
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
          )}
          <Box display="flex" width={'80%'} margin={'0 auto 1rem'}>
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
          </Box>
          <Box display="flex" width={'80%'} margin={'0 auto 1rem'}>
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
          <Button autoFocus onClick={() => setOpenDialog(false)}>
            انصراف
          </Button>
          <Button type="submit">{mode === 'Insert' ? 'ثبت' : 'ویرایش'}</Button>
        </DialogActions>
      </form>
    </Dialog>
  );
};

export default DialogProductOption;