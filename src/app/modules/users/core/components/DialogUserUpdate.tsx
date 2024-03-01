import {Dispatch, FC, SetStateAction, useEffect} from 'react';
import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import DialogActions from '@mui/material/DialogActions';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import {useMutation} from '@tanstack/react-query';
import {apis} from '@/app/modules/users/core/service';
import {useFormik} from 'formik';
import {toast} from 'react-toastify';
import Grid from '@mui/material/Grid';
import {validationSchemaUserUpdate} from '@/app/modules/users/core/content';
import FormLabel from '@mui/material/FormLabel';
import Switch from '@mui/material/Switch';

type Props = {
  open: boolean,
  setOpenDialog: Dispatch<SetStateAction<boolean>>,
  selectedItem: IUserEdit,
  onChange: () => void,
}

const DialogUserUpdate: FC<Props> = ({open, setOpenDialog, selectedItem, onChange}) => {
  
  // ------------------------- apisMethods --------------------------------
  const {mutate: update} = useMutation(apis.user.edit);
  
  // ------------------------- method --------------------------------
  const formik = useFormik({
    initialValues: {...selectedItem},
    validationSchema: validationSchemaUserUpdate,
    onSubmit: (values) => {
      update({...values} as IUserEdit, {
        onSuccess: (res) => {
          if (res) {
            toast.success(` کاربر${values.firstname + ' ' + values.lastname} با موفقیت ثبت شد `);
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
    <Dialog
      sx={{'& .MuiDialog-paper': {width: '30%', minWidth: '400px'}}}
      maxWidth="sm"
      open={open}
    >
      <DialogTitle>
        <Box display={'flex'} alignItems={'center'} justifyContent={'space-between'}>
          <Typography variant={'button'}>
            افزودن کاربر جدید
          </Typography>
        </Box>
      </DialogTitle>
      <form onSubmit={formik.handleSubmit}>
        <DialogContent dividers>
          <Grid container alignItems={'center'} spacing={'20px'}>
            <Grid item xs={12} display={'flex'} gap={'20px'}>
              <Grid item xs={12} md={6}>
                <TextField
                  id="firstname"
                  color="secondary"
                  variant="outlined"
                  label="نام"
                  name="firstname"
                  value={formik.values.firstname}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  error={formik.touched.firstname && Boolean(formik.errors.firstname)}
                  helperText={formik.touched.firstname && formik.errors.firstname}/>
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  id="lastname"
                  color="secondary"
                  variant="outlined"
                  label="نام خانوادگی"
                  name="lastname"
                  value={formik.values.lastname}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  error={formik.touched.lastname && Boolean(formik.errors.lastname)}
                  helperText={formik.touched.lastname && formik.errors.lastname}/>
              </Grid>
            </Grid>
            <Grid item xs={12} display={'flex'} gap={'20px'}>
              <Grid item xs={12} md={6}>
                <TextField
                  id="nationalCode"
                  color="secondary"
                  variant="outlined"
                  label="کد ملی"
                  name="nationalCode"
                  value={formik.values.nationalCode}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  error={formik.touched.nationalCode && Boolean(formik.errors.nationalCode)}
                  helperText={formik.touched.nationalCode && formik.errors.nationalCode}/>
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  id="mobile"
                  color="secondary"
                  variant="outlined"
                  label="تلفن همراه"
                  name="mobile"
                  value={formik.values.mobile}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  error={formik.touched.mobile && Boolean(formik.errors.mobile)}
                  helperText={formik.touched.mobile && formik.errors.mobile}/>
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
            <Button variant={'contained'} type="submit">ویرایش</Button>
          </Box>
        </DialogActions>
      </form>
    </Dialog>
  );
};

export default DialogUserUpdate;