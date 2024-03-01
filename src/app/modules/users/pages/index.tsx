// material
import Container from '@mui/material/Container';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import TableRow from '@mui/material/TableRow';
import TableCell from '@mui/material/TableCell';
import IconButton from '@mui/material/IconButton';
import Tooltip from '@mui/material/Tooltip';
import Typography from '@mui/material/Typography';

// icons
import AddIcon from '@mui/icons-material/Add';
import EditIcon from '@mui/icons-material/Edit';
import ControlPointIcon from '@mui/icons-material/ControlPoint';
import LockOpenIcon from '@mui/icons-material/LockOpen';

// in base theme
import TableList from '@/core/components/table-list';
import TableRowsLoader from '@/core/components/table-skeleton';
import CustomPagination from '@/core/components/pagination';

// module
import DialogUserRegister from '@/app/modules/users/core/components/DialogUserRegister.tsx';
import useUsersApiHook from '@/app/modules/users/core/hook/useUsersApiHook.ts';
import FilterTable from '@/core/components/filter/FilterTable.tsx';
import {ChangeEvent} from 'react';
import {getRowPerItem} from '@/core/helper';
import {HeaderPage} from '@/core/styled';
import FilterIcon from '@/core/components/filter/FilterIcon.tsx';
import {UsersTableHeader} from '@/app/modules/users/core/content';
import DialogUserUpdate from '@/app/modules/users/core/components/DialogUserUpdate.tsx';
import DialogInsertRole from '@/app/modules/users/core/components/DialogInsertRole.tsx';
import DialogChangePassword from '@/app/modules/users/core/components/DialogChangePassword.tsx';

const Users = () => {
  
  // ------------------------- useHook --------------------------------
  const {
    openFilterBox,
    openDialog,
    openDialogUpdate,
    openDialogRole,
    openDialogChangePassword,
    pageCount,
    users,
    brands,
    shops,
    roles,
    payload,
    setPayload,
    setOpenFilterBox,
    dataFilter,
    paginationModel,
    setPaginationModel,
    setOpenDialog,
    setOpenDialogUpdate,
    setOpenDialogRole,
    setOpenDialogChangePassword,
    selectedItem,
    onSubmit,
    getUsersApi,
    register,
    addRole,
    setNewPassword,
    updateUser
  } = useUsersApiHook();
  
  // ------------------------- method --------------------------------
  const onChangeFilter = (value: string, label: string) => {
    const params = {...payload};
    (params as any)[label] = value;
    setPayload({...params});
  };
  
  const onchangePagination = (_event: ChangeEvent<unknown>, newPage: number) => {
    setPaginationModel((perItem) => ({...perItem, page: newPage}));
    setPayload((perItem) => ({...perItem, page: newPage}));
  };
  // ------------------------- dom --------------------------------
  return (
    <Container maxWidth="xl">
      <Box padding={'1.5rem 0'}>
        <HeaderPage>
          <Typography variant={'h3'} color={'secondary'}>کاربران</Typography>
          <Box display={'flex'} justifyContent={'flex-start'} gap={'1rem'}>
            <Button variant="contained" startIcon={<AddIcon/>} onClick={register}>
              افزودن کاربر جدید
            </Button>
          </Box>
        </HeaderPage>
        <Card>
          <FilterIcon openFilterBox={openFilterBox} setOpenFilterBox={setOpenFilterBox}/>
          <Box maxHeight={openFilterBox ? '500px' : '0px'} overflow={'hidden'}
            sx={{transition: 'all 0.5s ease-in-out'}}>
            <FilterTable data={dataFilter} onChangeField={onChangeFilter} onSend={getUsersApi}/>
          </Box>
          <CardContent>
            <TableList headerCells={UsersTableHeader}>
              {users ? (
                users?.map((item, index) => (
                  <TableRow key={item.pkId}>
                    <TableCell
                      align="center">{getRowPerItem(index, paginationModel.page, paginationModel.perPage)}</TableCell>
                    <TableCell align="center">{item.itemCode}</TableCell>
                    <TableCell align="center">{item.username}</TableCell>
                    <TableCell align="center">{item.fullname}</TableCell>
                    <TableCell align="center">{item.nationalCode}</TableCell>
                    <TableCell align="center">{item.mobile}</TableCell>
                    <TableCell align="center">{item.brandName || '--'}</TableCell>
                    <TableCell align="center">
                      <Tooltip title={item.roles.map(item => {
                        return item.role
                      }).toString()}>
                        <Typography>
                          {item.roles.map(item => {
                            return item.role
                          }).toString().length > 20 ? item.roles.map(item => {
                              return item.role
                            }).toString().substring(0, 20) + '...' : item.roles.map(item => {
                              return item.role
                            }).toString()}
                        </Typography>
                      </Tooltip>
                    </TableCell>
                    <TableCell align="center">{item.state ? 'فعال' : 'غیر فعال'}</TableCell>
                    <TableCell align="center">{item.createAt}</TableCell>
                    <TableCell align="center">
                      <Tooltip arrow title="اضافه کردن نقش">
                        <IconButton color="secondary" onClick={() => addRole(item)}>
                          <ControlPointIcon/>
                        </IconButton>
                      </Tooltip>
                      <Tooltip arrow title="ویرایش کاربر">
                        <IconButton color="secondary" onClick={() => updateUser(item)}>
                          <EditIcon/>
                        </IconButton>
                      </Tooltip>
                      <Tooltip arrow title="تغییر رمز عبور">
                        <IconButton color="secondary" onClick={() => setNewPassword(item)}>
                          <LockOpenIcon/>
                        </IconButton>
                      </Tooltip>
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRowsLoader rowsNum={10} column={4}/>
              )}
            </TableList>
            {users.length > 0 &&
              <Box position={'relative'}>
                <CustomPagination pageCount={pageCount} pagination={paginationModel}
                  onChangePage={onchangePagination}/>
              </Box>}
          </CardContent>
        </Card>
      </Box>
      <DialogUserRegister open={openDialog} setOpenDialog={setOpenDialog}
        selectedItem={selectedItem as IUserRegister}
        brands={brands}
        shops={shops}
        roles={roles}
        onChange={onSubmit}
      />
      <DialogUserUpdate open={openDialogUpdate} setOpenDialog={setOpenDialogUpdate}
        selectedItem={selectedItem as IUserEdit}
        onChange={onSubmit}/>
      
      <DialogInsertRole open={openDialogRole} setOpenDialog={setOpenDialogRole} selectedItem={selectedItem as ISetRole}
        shops={shops} roles={roles} onChange={onSubmit}/>
      
      <DialogChangePassword open={openDialogChangePassword} setOpenDialog={setOpenDialogChangePassword}
        selectedItem={selectedItem as IUserChangePassword} onChange={onSubmit}/>
    
    </Container>
  )
}

export default Users;
