import Container from '@mui/material/Container';
import Box from '@mui/material/Box';
import AddIcon from '@mui/icons-material/Add';
// import DownloadIcon from '@mui/icons-material/Download';
import CloudUploadIcon from '@mui/icons-material/CloudUpload';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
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
import {ShopTableHeader} from '@/app/modules/brands/core/content/shop.ts';
import TableRowsLoader from '@/core/components/table-skeleton';
import TableList from '@/core/components/table-list';
import DialogShop from '@/app/modules/brands/core/components/DialogShop.tsx';
import {colors} from '@/core/theme/schemes/colors.ts';
import CustomPagination from '@/core/components/pagination';
import useShopApiHook from '@/app/modules/brands/core/hook/useShopApiHook.ts';
import {HeaderPage, VisuallyHiddenInput} from '@/core/styled';
import FilterTable from '@/core/components/filter/FilterTable.tsx';
import {ChangeEvent} from 'react';
import {getRowPerItem} from '@/core/helper';
import FilterIcon from '@/core/components/filter/FilterIcon.tsx';

const Shops = () => {
  // ------------------------- useHook --------------------------------
  const {
    openFilterBox,
    shops,
    pageCount,
    paginationModel,
    setPaginationModel,
    openDialog,
    setOpenDialog,
    mode,
    payload,
    setPayload,
    setOpenFilterBox,
    selectedItem,
    dataFilter,
    setDeleteDialog,
    deleteDialog,
    brands,
    addShop,
    getShops,
    updateShop,
    deleteItem,
    showDialogDelete,
    onSubmit,
    // downloadExcelTemplate,
    changeFile
  } = useShopApiHook();
  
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
          <Typography variant={'h3'} color={'secondary'}>شعب</Typography>
          <Box display={'flex'} justifyContent={'flex-start'} gap={'1rem'}>
            <Button variant="contained" startIcon={<AddIcon/>} onClick={addShop}>
              افزودن شعبه جدید
            </Button>
            <Button component="label" variant="contained" color={'secondary'} startIcon={<CloudUploadIcon/>}>
              آپلود فایل اکسل
              <VisuallyHiddenInput type="file" onChange={changeFile}/>
            </Button>
          </Box>
        </HeaderPage>
        <Card>
          <FilterIcon openFilterBox={openFilterBox} setOpenFilterBox={setOpenFilterBox}/>
          <Box maxHeight={openFilterBox ? '500px' : '0px'} overflow={'hidden'}
            sx={{transition: 'all 0.5s ease-in-out'}}>
            <FilterTable data={dataFilter} onChangeField={onChangeFilter} onSend={getShops}/>
          </Box>
          <CardContent>
            <TableList headerCells={ShopTableHeader}>
              {shops ? (
                shops?.map((item, index) => (
                  <TableRow key={item.itemCode}>
                    <TableCell
                      align="center">{getRowPerItem(index, paginationModel.page, paginationModel.perPage)}</TableCell>
                    <TableCell align="center">{item.itemCode}</TableCell>
                    <TableCell align="center">{item.brandName}</TableCell>
                    <TableCell align="center">{item.name}</TableCell>
                    <TableCell align="center">{item.manager}</TableCell>
                    <TableCell align="center">
                      <Tooltip title={item.address}>
                        <Typography>
                          {item.address.length > 20 ? item.address.substring(0, 20) + '...' : item.address}
                        </Typography>
                      </Tooltip>
                    </TableCell>
                    <TableCell align="center">{item.phone}</TableCell>
                    <TableCell align="center">
                      <Tooltip title={item.description}>
                        <Typography>
                          {item.description.length > 20 ? item.description.substring(0, 20) + '...' : item.description}
                        </Typography>
                      </Tooltip>
                    </TableCell>
                    <TableCell align="center">{item.state ? 'فعال' : 'غیر فعال'}</TableCell>
                    <TableCell align="center">
                      <Tooltip arrow title="ویرایش شعبه">
                        <IconButton color="secondary" onClick={() => updateShop(item)}>
                          <EditIcon/>
                        </IconButton>
                      </Tooltip>
                      <Tooltip arrow title="حذف شعبه">
                        <IconButton color="secondary" onClick={() => showDialogDelete(item)}>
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
                  onChangePage={onchangePagination}/>
              </Box>
            }
          </CardContent>
        </Card>
      </Box>
      <DialogShop open={openDialog} setOpenDialog={setOpenDialog} mode={mode}
        selectedItem={selectedItem}
        brands={brands}
        onChange={onSubmit}
      />
      
      <Dialog
        sx={{'& .MuiDialog-paper': {width: '350px'}}}
        maxWidth="sm"
        onClose={() => setDeleteDialog(false)}
        open={deleteDialog}
      >
        <DialogTitle>{` حذف سازمان/فروشگاه ${selectedItem.name}`}</DialogTitle>
        <DialogContent dividers>
          <Typography variant={'h4'} color={colors.error.dark}>
            آیا از حذف این شعبه اطمینان دارید؟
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
