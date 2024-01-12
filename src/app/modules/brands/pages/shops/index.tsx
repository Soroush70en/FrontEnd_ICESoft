import Container from '@mui/material/Container';
import Box from '@mui/material/Box';
import AddIcon from '@mui/icons-material/Add';
import DownloadIcon from '@mui/icons-material/Download';
import CloudUploadIcon from '@mui/icons-material/CloudUpload';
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
import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';
import {initShop, ShopTableHeader} from '@/app/modules/brands/core/content/shop.ts';
import TableRowsLoader from '@/core/components/table-skeleton';
import TableList from '@/core/components/table-list';
import DialogShop from '@/app/modules/brands/pages/shops/components/DialogShop.tsx';
import {colors} from '@/core/theme/schemes/colors.ts';
import CustomPagination from '@/core/components/pagination';
import useShopApiHook from '@/app/modules/brands/core/hook/useShopApiHook.ts';
import {VisuallyHiddenInput} from '@/core/styled';
import Grid from '@mui/material/Grid';
import Filter from '@/core/components/filter';

const Shops = () => {
  // ------------------------- useHook --------------------------------
  const {
    shops,
    pageCount,
    paginationModel,
    setPaginationModel,
    openDialog,
    setOpenDialog,
    mode,
    selectedItem,
    filteredDataPage,
    setDeleteDialog,
    deleteDialog,
    brands,
    addShop,
    updateShop,
    deleteItem,
    showDialogDelete,
    onSubmit,
    downloadExcelTemplate,
    changeFile
  } = useShopApiHook();
  
  // ------------------------- method --------------------------------
  const onChangeFilter = (value: string, label: string) => {
    console.log(value, label, 'on change value');
  };
  // ------------------------- dom --------------------------------
  return (
    <Container maxWidth="xl">
      <Box padding={'2rem 0'}>
        <Card>
          <Stack padding={2}>
            <Box width={'100%'} display={'flex'} justifyContent={'flex-end'} gap={'1rem'}>
              <Button variant="contained" startIcon={<AddIcon/>} onClick={addShop}>
                افزودن فروشگاه جدید
              </Button>
              <Button variant="contained" color={'success'} startIcon={<DownloadIcon/>} onClick={downloadExcelTemplate}>
                دانلود تمپلیت اکسل
              </Button>
            </Box>
            <Grid container my={'10px'} spacing={2} sx={{alignItems: 'center'}}>
              {filteredDataPage?.list?.map((item, index) => (
                <Grid item xs={3} key={index}>
                  <Filter type={item.type} fieldName={item.fieldName} pageName={filteredDataPage.page}
                    value={filteredDataPage.fields[item.fieldName]} params={item.params}
                    onChangeValue={onChangeFilter}/>
                </Grid>
              ))}
              <Grid item xs={1}>
                <Button fullWidth variant="contained" color={'success'} size={'large'} onClick={addShop}>
                  فیلتر
                </Button>
              </Grid>
            </Grid>
          </Stack>
          <CardContent>
            <TableList headerCells={ShopTableHeader}>
              {shops ? (
                shops?.map((item) => (
                  <TableRow key={item.itemCode}>
                    <TableCell align="center">{item.name}</TableCell>
                    <TableCell align="center">{item.itemCode}</TableCell>
                    <TableCell align="center">{item.manager}</TableCell>
                    <TableCell align="center">{item.address}</TableCell>
                    <TableCell align="center">{item.phone}</TableCell>
                    <TableCell align="center">{item.description}</TableCell>
                    <TableCell align="center">{item.state ? 'فعال' : 'غیر فعال'}</TableCell>
                    <TableCell align="center">
                      <Tooltip arrow title="ویرایش فروشگاه">
                        <IconButton color="warning" onClick={() => updateShop(item)}>
                          <EditIcon/>
                        </IconButton>
                      </Tooltip>
                      <Tooltip arrow title="حذف فروشگاه">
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
            {shops.length > 0 &&
              <Box position={'relative'}>
                <CustomPagination pageCount={pageCount} pagination={paginationModel}
                  onChangePage={(_event, page) => setPaginationModel({
                    ...paginationModel,
                    page: page
                  })}/>
                <Box position={'absolute'} right={'1rem'} top={'50%'} sx={{transform: 'translateY(-50%)'}}>
                  <Button component="label" variant="contained" color={'error'} startIcon={<CloudUploadIcon/>}>
                    آپلود فایل اکسل
                    <VisuallyHiddenInput type="file" onChange={changeFile}/>
                  </Button>
                </Box>
              </Box>
            }
          </CardContent>
        </Card>
      </Box>
      <DialogShop open={openDialog} setOpenDialog={setOpenDialog} mode={mode}
        selectedItem={mode === 'Insert' ? initShop : selectedItem}
        brands={brands}
        onChange={onSubmit}
      />
      
      <Dialog
        sx={{'& .MuiDialog-paper': {width: '350px'}}}
        maxWidth="sm"
        onClose={() => setDeleteDialog(false)}
        open={deleteDialog}
      >
        <DialogTitle>{` حذف برند${selectedItem.name}`}</DialogTitle>
        <DialogContent dividers>
          <Typography variant={'h4'} color={colors.error.dark}>
            آیا از حذف این فروشگاه اطمینان دارید؟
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

export default Shops;
