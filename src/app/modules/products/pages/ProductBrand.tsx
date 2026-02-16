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
import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';

// in modules
import DialogProductOption from '@/app/modules/products/core/components/DialogProductOption.tsx';
import TableList from '@/core/components/table-list';
import {initProductOption, ProductOptionTableHeader} from '@/app/modules/products/core/content/productOption.ts';
import TableRowsLoader from '@/core/components/table-skeleton';
import {colors} from '@/core/theme/schemes/colors.ts';
import CustomPagination from '@/core/components/pagination';
import useProductOptionApiHook from '@/app/modules/products/core/hook/useProductOptionApiHook.ts';
import FilterTable from '@/core/components/filter/FilterTable.tsx';
import {ChangeEvent} from 'react';
import {getRowPerItem} from '@/core/helper';
import {HeaderPage} from '@/core/styled';
import FilterIcon from '@/core/components/filter/FilterIcon.tsx';

const ProductBrand = () => {
  
  // ------------------------- useHook --------------------------------
  const {
    openFilterBox,
    openDialog,
    deleteDialog,
    mode,
    pageCount,
    productsOption,
    paginationModel,
    payload,
    setPayload,
    setOpenFilterBox,
    dataFilter,
    setPaginationModel,
    setOpenDialog,
    selectedItem,
    setDeleteDialog,
    addProductOption,
    getProductsOption,
    updateProductOption,
    deleteItem,
    showDialogDelete,
    onSubmit
    // downloadExcelTemplate,
    // changeFile
  } = useProductOptionApiHook('productBrand');
  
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
          <Typography variant={'h3'} color={'secondary'}>سازمان/فروشگاه محصول</Typography>
          <Box display={'flex'} justifyContent={'flex-start'} gap={'1rem'}>
            <Button variant="contained" startIcon={<AddIcon/>} onClick={addProductOption}>
              افزودن سازمان/فروشگاه جدید محصول
            </Button>
          </Box>
        </HeaderPage>
        <Card>
          <FilterIcon openFilterBox={openFilterBox} setOpenFilterBox={setOpenFilterBox}/>
          <Box maxHeight={openFilterBox ? '500px' : '0px'} overflow={'hidden'}
            sx={{transition: 'all 0.5s ease-in-out'}}>
            <FilterTable data={dataFilter} onChangeField={onChangeFilter} onSend={getProductsOption}/>
          </Box>
          <CardContent>
            <TableList headerCells={ProductOptionTableHeader}>
              {productsOption ? (
                productsOption?.map((item, index) => (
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
                      <Tooltip arrow title="ویرایش سازمان/فروشگاه محصول">
                        <IconButton color="secondary" onClick={() => updateProductOption(item)}>
                          <EditIcon/>
                        </IconButton>
                      </Tooltip>
                      <Tooltip arrow title="حذف سازمان/فروشگاه محصول">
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
            {productsOption.length > 0 &&
              <Box position={'relative'}>
                <CustomPagination pageCount={pageCount} pagination={paginationModel}
                  onChangePage={onchangePagination}/>
                {/* <Box position={'absolute'} right={'1rem'} top={'50%'} sx={{transform: 'translateY(-50%)'}}>*/}
                {/*  <Button component="label" variant="contained" color={'error'} startIcon={<CloudUploadIcon/>}>*/}
                {/*    آپلود فایل اکسل*/}
                {/*    <VisuallyHiddenInput type="file" onChange={changeFile}/>*/}
                {/*  </Button>*/}
                {/* </Box>*/}
              </Box>}
          </CardContent>
        </Card>
      </Box>
      <DialogProductOption
        open={openDialog}
        setOpenDialog={setOpenDialog}
        mode={mode}
        pageName={'productBrand'}
        selectedItem={mode === 'Insert' ? initProductOption : selectedItem}
        onChange={onSubmit}
      />
      
      <Dialog
        sx={{'& .MuiDialog-paper': {width: '350px'}}}
        maxWidth="sm"
        onClose={() => setDeleteDialog(false)}
        open={deleteDialog}
      >
        <DialogTitle>{` حذف سازمان/فروشگاه محصول ${selectedItem.title}`}</DialogTitle>
        <DialogContent dividers>
          <Typography variant={'h4'} color={colors.error.dark}>
            آیا از حذف این سازمان/فروشگاه محصول اطمینان دارید؟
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

export default ProductBrand;
