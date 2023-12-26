import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import FormLabel from '@mui/material/FormLabel';
import Switch from '@mui/material/Switch';
import DialogActions from '@mui/material/DialogActions';
import Button from '@mui/material/Button';
import {Dispatch, FC, SetStateAction} from 'react';
import {useMutation} from '@tanstack/react-query';
import {apis} from '@/app/modules/brands/core/service';
import {useFormik} from 'formik';
import * as yup from 'yup'

type Props = {
  isOpen: boolean,
  setOpen: Dispatch<SetStateAction<boolean>>
}

const validationSchema = yup.object({
  itemCode: yup
    .string().required('وارد کردن کدینگ الزامی است'),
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
const DialogBrand: FC<Props> = ({isOpen, setOpen}) => {
  const {mutate: createBrand} = useMutation(apis.brands.createBrand)
  
  const formik = useFormik({
    initialValues: {
      itemCode: '',
      title: '',
      description: '',
      state: true
    },
    validationSchema: validationSchema,
    onSubmit: (values) => {
      createBrand({...values}, {
        onSuccess: (res) => {
          console.log(res)
        }
      })
    },
  });
  return (
    <Dialog
      sx={{'& .MuiDialog-paper': {width: '30%'}}}
      maxWidth="sm"
      open={isOpen}
    >
      <DialogTitle>افزودن برند جدید</DialogTitle>
      <form onSubmit={formik.handleSubmit}>
        <DialogContent dividers>
          <Box display='flex' width={'80%'} margin={'0 auto 1rem'}>
            <TextField
              id='itemCode'
              color='secondary'
              variant='outlined'
              label='کدینگ'
              name="itemCode"
              value={formik.values.itemCode}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={formik.touched.itemCode && Boolean(formik.errors.itemCode)}
              helperText={formik.touched.itemCode && formik.errors.itemCode}/>
          </Box>
          <Box display='flex' width={'80%'} margin={'0 auto 1rem'}>
            <TextField
              id='itemCode'
              color='secondary'
              variant='outlined'
              label='عنوان برند'
              name="title"
              value={formik.values.title}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={formik.touched.title && Boolean(formik.errors.title)}
              helperText={formik.touched.title && formik.errors.title}/>
          </Box>
          <Box display='flex' width={'80%'} margin={'0 auto 1rem'}>
            <TextField
              id='itemCode'
              color='secondary'
              variant='outlined'
              label='توضیحات'
              name="description"
              value={formik.values.description}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={formik.touched.description && Boolean(formik.errors.description)}
              helperText={formik.touched.description && formik.errors.description}/>
          </Box>
          <Box display='flex' width={'80%'} margin={'0 auto 1rem'} gap={'5px'}>
            <FormLabel>وضعیت</FormLabel>
            <Switch
              defaultChecked
              name="state"
              value={formik.values.state}
              onChange={formik.handleChange}/>
          </Box>
        </DialogContent>
        <DialogActions>
          <Button autoFocus onClick={() => setOpen(false)}>
            انصراف
          </Button>
          <Button type="submit">ثبت برند</Button>
        </DialogActions>
      </form>
    </Dialog>
  )
}

export default DialogBrand