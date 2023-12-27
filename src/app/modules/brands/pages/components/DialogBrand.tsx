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
import {apis} from '@/app/modules/brands/core/service';
import {useFormik} from 'formik';
import * as yup from 'yup';
import {IBrands} from '@/app/modules/brands/core/model';

type Props = {
  open: boolean,
  setOpenDialog: Dispatch<SetStateAction<boolean>>,
  mode: 'Insert' | 'Update',
  selectedItem: Omit<IBrands, 'createAt' | 'createdAt'>,
  onChange: (title: string) => void,
  onError: () => void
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
const DialogBrand: FC<Props> = ({open, setOpenDialog, mode, selectedItem, onChange, onError}) => {
  
  // ------------------------- mutation --------------------------------
  const {mutate: createBrand} = useMutation(apis.brands.createBrand);
  const {mutate: editBrand} = useMutation(apis.brands.editBrand);
  
  // ------------------------- method --------------------------------
  const formik = useFormik({
    initialValues: {...selectedItem},
    validationSchema: validationSchema,
    onSubmit: (values) => {
      if (mode === 'Insert') {
        createBrand({...values} as Omit<IBrands, 'createAt' | 'createdAt'>, {
          onSuccess: () => {
            onChange(` برند${values.title} با موفقیت ثبت شد `);
          },
          onError: () => {
            onError();
          }
        });
      } else {
        console.log('update');
        editBrand({...values} as Omit<IBrands, 'createAt' | 'createdAt'>, {
          onSuccess: () => {
            onChange(` برند${values.title} با موفقیت بروزرسانی شد `);
          },
          onError: () => {
            onError();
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
      sx={{'& .MuiDialog-paper': {width: '30%'}}}
      maxWidth="sm"
      onClose={() => setOpenDialog(false)}
      open={open}
    >
      <DialogTitle>{mode === 'Insert' ? 'افزودن برند جدید' : 'ویرایش برند'}</DialogTitle>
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
              id="itemCode"
              color="secondary"
              variant="outlined"
              label="عنوان برند"
              name="title"
              value={formik.values.title}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={formik.touched.title && Boolean(formik.errors.title)}
              helperText={formik.touched.title && formik.errors.title}/>
          </Box>
          <Box display="flex" width={'80%'} margin={'0 auto 1rem'}>
            <TextField
              id="itemCode"
              color="secondary"
              variant="outlined"
              label="توضیحات"
              name="description"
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
          <Button type="submit">{mode === 'Insert' ? 'ثبت برند' : 'ویرایش برند'}</Button>
        </DialogActions>
      </form>
    </Dialog>
  );
};

export default DialogBrand;