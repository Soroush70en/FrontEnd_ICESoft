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
import DialogTitle from '@mui/material/DialogTitle';
import Dialog from '@mui/material/Dialog';
import DialogContent from '@mui/material/DialogContent';
import Typography from '@mui/material/Typography';
import DialogActions from '@mui/material/DialogActions';

// icons
import AddIcon from '@mui/icons-material/Add';
// import DownloadIcon from '@mui/icons-material/Download';
import CloudUploadIcon from '@mui/icons-material/CloudUpload';
import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';

// in base theme
import TableList from '@/core/components/table-list';
import TableRowsLoader from '@/core/components/table-skeleton';
import {colors} from '@/core/theme/schemes/colors.ts';
import CustomPagination from '@/core/components/pagination';
import {HeaderPage} from '@/core/styled';

// module
import DialogBrand from '@/app/modules/brands/core/components/DialogBrand.tsx';
import {BrandTableHeader, initBrand} from '@/app/modules/brands/core/content/brand.ts';
import useBrandApiHook from '@/app/modules/brands/core/hook/useBrandApiHook.ts';
import FilterTable from '@/core/components/filter/FilterTable.tsx';
import {getRowPerItem} from '@/core/helper';
import {ChangeEvent} from 'react';
import UploadFileDialog from '@/core/components/modal/UploadFileDialog.tsx';
import {baseUrl} from '@/core/services';
import FilterIcon from '@/core/components/filter/FilterIcon.tsx';


const Brands = () => {
  // ------------------------- useHook --------------------------------
  const {
    setOpenFilterBox,
    openDialog,
    deleteDialog,
    uploadDialog,
    mode,
    pageCount,
    brands,
    payload,
    setPayload,
    openFilterBox,
    dataFilter,
    paginationModel,
    setPaginationModel,
    setOpenDialog,
    setUploadDialog,
    selectedItem,
    setFile,
    setDeleteDialog,
    showUploadFileDialog,
    addBrand,
    getBrands,
    updateBrand,
    deleteItem,
    showDialogDelete,
    onSubmit,
    changeFile
  } = useBrandApiHook();
  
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
          <Typography variant={'h3'} color={'secondary'}>مشتریان</Typography>
          <Box display={'flex'} justifyContent={'flex-start'} gap={'1rem'}>
            <Button variant="contained" startIcon={<AddIcon/>} onClick={addBrand}>
              افزودن مشتری جدید
            </Button>
            <Button component="label" variant="contained"
              color={'secondary'} startIcon={<CloudUploadIcon/>} onClick={showUploadFileDialog}>
              آپلود فایل اکسل
            </Button>
          </Box>
        </HeaderPage>
        <Card>
          <FilterIcon openFilterBox={openFilterBox} setOpenFilterBox={setOpenFilterBox}/>
          <Box maxHeight={openFilterBox ? '500px' : '0px'} overflow={'hidden'}
            sx={{transition: 'all 0.5s ease-in-out'}}>
            <FilterTable data={dataFilter} onChangeField={onChangeFilter} onSend={getBrands}/>
          </Box>
          <CardContent>
            <TableList headerCells={BrandTableHeader}>
              {brands ? (
                brands?.map((item, index) => (
                  <TableRow key={item.pkId}>
                    <TableCell
                      align="center">{getRowPerItem(index, paginationModel.page, paginationModel.perPage)}</TableCell>
                    <TableCell align="center">{item.itemCode}</TableCell>
                    <TableCell align="center">{item.title}</TableCell>
                    <TableCell align="center">
                      <Tooltip title={item.description}>
                        <Typography>
                          {item.description.length > 20 ? item.description.substring(0, 20) + '...' : item.description}
                        </Typography>
                      </Tooltip>
                    </TableCell>
                    <TableCell align="center">{item.state ? 'فعال' : 'غیر فعال'}</TableCell>
                    <TableCell align="center">{item.createAt}</TableCell>
                    <TableCell align="center">
                      <Tooltip arrow title="ویرایش مشتری">
                        <IconButton color="secondary" onClick={() => updateBrand(item)}>
                          <EditIcon/>
                        </IconButton>
                      </Tooltip>
                      <Tooltip arrow title="حذف مشتری">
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
            {brands.length > 0 &&
              <Box position={'relative'}>
                <CustomPagination pageCount={pageCount} pagination={paginationModel}
                  onChangePage={onchangePagination}/>
              </Box>}
          </CardContent>
        </Card>
      </Box>
      <DialogBrand open={openDialog} setOpenDialog={setOpenDialog} mode={mode}
        selectedItem={mode === 'Insert' ? initBrand : selectedItem}
        onChange={onSubmit}
      />
      
      <UploadFileDialog open={uploadDialog} setOpenDialog={setUploadDialog} setFile={setFile}
        link={`${baseUrl}/Brand/GetBrandTemplateExcel`}
        onChange={changeFile}/>
      
      <Dialog
        sx={{'& .MuiDialog-paper': {width: '350px'}}}
        maxWidth="sm"
        onClose={() => setDeleteDialog(false)}
        open={deleteDialog}
      >
        <DialogTitle>{` حذف مشتری ${selectedItem.title}`}</DialogTitle>
        <DialogContent dividers>
          <Typography variant={'h4'} color={colors.error.dark}>
            آیا از حذف این مشتری اطمینان دارید؟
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

export default Brands;
