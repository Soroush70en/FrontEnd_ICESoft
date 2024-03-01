import {Dispatch, FC, SetStateAction, useEffect} from 'react';
import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import Box from '@mui/material/Box';
import DialogActions from '@mui/material/DialogActions';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import {useMutation} from '@tanstack/react-query';
import {apis} from '@/app/modules/users/core/service';
import {useFormik} from 'formik';
import {toast} from 'react-toastify';
import Grid from '@mui/material/Grid';
import {validationSchemaInsertRole} from '@/app/modules/users/core/content';
import FormControl from '@mui/material/FormControl';
import InputLabel from '@mui/material/InputLabel';
import Select from '@mui/material/Select';
import MenuItem from '@mui/material/MenuItem';
import {IShop} from '@/app/modules/brands/core/model/shop.ts';

type Props = {
  open: boolean,
  setOpenDialog: Dispatch<SetStateAction<boolean>>,
  selectedItem: ISetRole,
  shops: IShop[],
  roles: IRole[],
  onChange: () => void,
}

const DialogInsertRole: FC<Props> = ({open, setOpenDialog, selectedItem, shops, roles, onChange}) => {
  
  // ------------------------- apisMethods --------------------------------
  const {mutate: createRole} = useMutation(apis.role.insertRole);
  
  // ------------------------- method --------------------------------
  const formik = useFormik({
    initialValues: {...selectedItem},
    validationSchema: validationSchemaInsertRole,
    onSubmit: (values) => {
      createRole({...values} as ISetRole, {
        onSuccess: (res) => {
          if (res) {
            toast.success(` نقش${values.role} با موفقیت ثبت شد `);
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
            افزودن نقش جدید
          </Typography>
        </Box>
      </DialogTitle>
      <form onSubmit={formik.handleSubmit}>
        <DialogContent dividers>
          <Grid container alignItems={'center'} spacing={'20px'}>
            <Grid item xs={12} display={'flex'} gap={'20px'}>
              <Grid item xs={12} md={6}>
                <FormControl fullWidth>
                  <InputLabel id="Fk-Brand-label"> نقش</InputLabel>
                  <Select
                    id="role"
                    label="نقش"
                    name="role"
                    value={formik.values?.role}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    error={formik.touched?.role && Boolean(formik.errors?.role)}
                  >
                    {roles?.map((item, index) => (
                      <MenuItem value={item.roleName} key={index}>{item.pRoleName}</MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Grid>
              <Grid item xs={12} md={6}>
                <FormControl fullWidth>
                  <InputLabel id="Fk-Brand-label"> شعبه</InputLabel>
                  <Select
                    id="shopId"
                    label=" شعبه"
                    name="shopId"
                    value={formik.values?.shopId}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    error={formik.touched?.shopId && Boolean(formik.errors?.shopId)}
                  >
                    {shops.map((item, index) => (
                      <MenuItem value={item.pkId} key={index}>{item.name}</MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Grid>
            </Grid>
          </Grid>
        </DialogContent>
        <DialogActions>
          <Box display={'flex'} alignItems={'center'} p={'8px 15px'} gap={'8px'}>
            <Button autoFocus color={'secondary'} onClick={() => setOpenDialog(false)}>
              انصراف
            </Button>
            <Button variant={'contained'} type="submit">ایجاد</Button>
          </Box>
        </DialogActions>
      </form>
    </Dialog>
  );
};

export default DialogInsertRole;