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
import {validationSchemaChangePassword} from '@/app/modules/users/core/content';

type Props = {
  open: boolean,
  setOpenDialog: Dispatch<SetStateAction<boolean>>,
  selectedItem: IUserChangePassword,
  onChange: () => void,
}

const DialogChangePassword: FC<Props> = ({open, setOpenDialog, selectedItem, onChange}) => {
  
  // ------------------------- apisMethods --------------------------------
  const {mutate: changePassword} = useMutation(apis.user.changePassword);
  
  // ------------------------- method --------------------------------
  const formik = useFormik({
    initialValues: {...selectedItem},
    validationSchema: validationSchemaChangePassword,
    onSubmit: (values) => {
      changePassword({...values} as IUserChangePassword, {
        onSuccess: (res) => {
          if (res) {
            toast.success(` کاربر${values.username} با موفقیت ثبت شد `);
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
      sx={{'& .MuiDialog-paper': {width: '20%', minWidth: '340px'}}}
      maxWidth="sm"
      open={open}
    >
      <DialogTitle>
        <Box display={'flex'} alignItems={'center'} justifyContent={'space-between'}>
          <Typography variant={'button'}>
            تغییر پسورد
          </Typography>
        </Box>
      </DialogTitle>
      <form onSubmit={formik.handleSubmit}>
        <DialogContent dividers>
          <Grid container alignItems={'center'} spacing={'20px'}>
            <Grid item xs={12}>
              <TextField
                id="username"
                color="secondary"
                variant="outlined"
                label="نام کاربری"
                name="username"
                value={formik.values.username}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={formik.touched.username && Boolean(formik.errors.username)}
                helperText={formik.touched.username && formik.errors.username}/>
            </Grid>
            <Grid item xs={12}>
              <TextField
                id="password"
                color="secondary"
                variant="outlined"
                label="رمز عبور"
                name="password"
                value={formik.values.password}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={formik.touched.password && Boolean(formik.errors.password)}
                helperText={formik.touched.password && formik.errors.password}/>
            </Grid>
            <Grid item xs={12}>
              <TextField
                id="newPassword"
                color="secondary"
                variant="outlined"
                label="رمز عبور جدید"
                name="newPassword"
                value={formik.values.newPassword}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={formik.touched.newPassword && Boolean(formik.errors.newPassword)}
                helperText={formik.touched.newPassword && formik.errors.newPassword}/>
            </Grid>
            <Grid item xs={12}>
              <TextField
                id="repeatPassword"
                color="secondary"
                variant="outlined"
                label="تایید رمز عبور"
                name="repeatPassword"
                value={formik.values.repeatPassword}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={formik.touched.repeatPassword && Boolean(formik.errors.repeatPassword)}
                helperText={formik.touched.repeatPassword && formik.errors.repeatPassword}/>
            </Grid>
          </Grid>
        </DialogContent>
        <DialogActions>
          <Box display={'flex'} alignItems={'center'} p={'8px 15px'} gap={'8px'}>
            <Button autoFocus color={'secondary'} onClick={() => setOpenDialog(false)}>
              انصراف
            </Button>
            <Button variant={'contained'} type="submit">تایید</Button>
          </Box>
        </DialogActions>
      </form>
    </Dialog>
  );
};

export default DialogChangePassword;