// material
import Container from '@mui/material/Container';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Stack from '@mui/material/Stack';
import TableRow from '@mui/material/TableRow';
import TableCell from '@mui/material/TableCell';
import IconButton from '@mui/material/IconButton';
import Tooltip from '@mui/material/Tooltip';
import DialogTitle from '@mui/material/DialogTitle';
import Dialog from '@mui/material/Dialog';
import DialogContent from '@mui/material/DialogContent';
import Typography from '@mui/material/Typography';
import DialogActions from '@mui/material/DialogActions';

// icons
import AddIcon from '@mui/icons-material/Add';
import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';

// in base theme
import TableList from '@/core/components/table-list';
import TableRowsLoader from '@/core/components/table-skeleton';
import {colors} from '@/core/theme/schemes/colors.ts';
import CustomPagination from '@/core/components/pagination';

// module
import DialogAP from '@/app/modules/access-points/core/components/DialogAP.tsx';
import {ApTableHeader, initAp} from '@/app/modules/access-points/core/content';
import useAccessPointsApiHook from '@/app/modules/access-points/core/hook/useAccessPointsApiHook.ts';
import FilterTable from '@/core/components/filter/FilterTable.tsx';
import {ChangeEvent} from 'react';
import {getRowPerItem} from '@/core/helper';

const AccessPoints = () => {
  
  // ------------------------- useHook --------------------------------
  const {
    openDialog,
    deleteDialog,
    mode,
    pageCount,
    aps,
    shops,
    payload,
    setPayload,
    dataFilter,
    paginationModel,
    setPaginationModel,
    setOpenDialog,
    selectedItem,
    setDeleteDialog,
    addAp,
    getAps,
    updateAp,
    deleteItem,
    showDialogDelete,
    onSubmit
  } = useAccessPointsApiHook();
  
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
      <Box padding={'2rem 0'}>
        <Card>
          <Stack padding={2}>
            <Box width={'100%'} display={'flex'} justifyContent={'flex-start'} gap={'1rem'}>
              <Button variant="contained" startIcon={<AddIcon/>} onClick={addAp}>
                افزودن نقطه دسترسی جدید
              </Button>
            </Box>
            <FilterTable data={dataFilter} onChangeField={onChangeFilter} onSend={getAps}/>
          </Stack>
          <CardContent>
            <TableList headerCells={ApTableHeader}>
              {aps ? (
                aps?.map((item, index) => (
                  <TableRow key={item.pkId}>
                    <TableCell
                      align="center">{getRowPerItem(index, paginationModel.page, paginationModel.perPage)}</TableCell>
                    <TableCell align="center">{item.itemCode}</TableCell>
                    <TableCell align="center">{item.name}</TableCell>
                    <TableCell align="center">{item.ip}</TableCell>
                    <TableCell align="center">{item.port}</TableCell>
                    <TableCell align="center">{item.description}</TableCell>
                    <TableCell align="center">{item.state ? 'فعال' : 'غیر فعال'}</TableCell>
                    <TableCell align="center">{item.createAt}</TableCell>
                    <TableCell align="center">
                      <Tooltip arrow title="ویرایش نقطه دسترسی">
                        <IconButton color="warning" onClick={() => updateAp(item)}>
                          <EditIcon/>
                        </IconButton>
                      </Tooltip>
                      <Tooltip arrow title="حذف نقطه دسترسی">
                        <IconButton color="error" onClick={() => showDialogDelete(item)}>
                          <DeleteIcon/>
                        </IconButton>
                      </Tooltip>
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRowsLoader rowsNum={10} column={4}/>
              )}
            </TableList>
            {aps.length > 0 &&
              <Box position={'relative'}>
                <CustomPagination pageCount={pageCount} pagination={paginationModel}
                  onChangePage={onchangePagination}/>
              </Box>}
          </CardContent>
        </Card>
      </Box>
      <DialogAP open={openDialog} setOpenDialog={setOpenDialog} mode={mode}
        selectedItem={mode === 'Insert' ? initAp : selectedItem}
        shops={shops}
        onChange={onSubmit}
      />
      
      <Dialog
        sx={{'& .MuiDialog-paper': {width: '350px'}}}
        maxWidth="sm"
        onClose={() => setDeleteDialog(false)}
        open={deleteDialog}
      >
        <DialogTitle>{` حذف نقطه دسترسی${selectedItem.name}`}</DialogTitle>
        <DialogContent dividers>
          <Typography variant={'h4'} color={colors.error.dark}>
            آیا از حذف این نقطه دسترسی اطمینان دارید؟
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button autoFocus onClick={() => setDeleteDialog(false)}>
            خیر
          </Button>
          <Button onClick={deleteItem}>بله</Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
};

export default AccessPoints;
