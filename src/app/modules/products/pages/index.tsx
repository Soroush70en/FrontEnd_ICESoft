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
import AutoFixHighIcon from '@mui/icons-material/AutoFixHigh';

// in base theme
import TableList from '@/core/components/table-list';
import TableRowsLoader from '@/core/components/table-skeleton';
import {colors} from '@/core/theme/schemes/colors.ts';
import CustomPagination from '@/core/components/pagination';

// module
import DialogProduct from '@/app/modules/products/core/components/DialogProduct.tsx';
import {ProductTableHeader} from '@/app/modules/products/core/content/product.ts';
import useProductApiHook from '@/app/modules/products/core/hook/useProductApiHook.ts';
import {getRowPerItem} from '@/core/helper';
import Grid from '@mui/material/Grid';
import {
  ICostProduct, IDiscountProduct,
  IFeatureProduct, IInsertCostProductForShop,
  IProduct,
  IUpdateProductProfile
} from '@/app/modules/products/core/model/product.ts';
import DialogUpdateProduct from '@/app/modules/products/core/components/DialogUpdateProduct.tsx';
import DialogUpdateFeature from '@/app/modules/products/core/components/DialogUpdateFeature.tsx';
import {ChangeEvent} from 'react';
import FilterTable from '@/core/components/filter/FilterTable.tsx';
import {HeaderPage} from '@/core/styled';
import DialogUpdateCostProduct from '@/app/modules/products/core/components/DialogUpdateCostProduct.tsx';
import DialogInsertCostProductForShop from '@/app/modules/products/core/components/DialogInsertCostProductForShop.tsx';
import DialogUpdateDiscountProduct from '@/app/modules/products/core/components/DialogUpdateDiscountProduct.tsx';

const Product = () => {
  
  // ------------------------- useHook --------------------------------
  const {
    openDialog,
    openUpdateDialog,
    openFeatureDialog,
    openUpdateCostProductDialog,
    openInsertCostProductShopDialog,
    openUpdateDiscountProductDialog,
    // openUpdateCostProductShopDialog,
    deleteDialog,
    pageCount,
    payload,
    dataFilter,
    products,
    productsBrand,
    productsType,
    shops,
    paginationModel,
    setPayload,
    setPaginationModel,
    setOpenDialog,
    setOpenUpdateDialog,
    setOpenFeatureDialog,
    setOpenUpdateDiscountProductDialog,
    // setOpenUpdateCostProductShopDialog,
    setOpenInsertCostProductShopDialog,
    setOpenUpdateCostProductDialog,
    selectedItem,
    setDeleteDialog,
    getProductsApi,
    addProduct,
    showDialogCostProduct,
    showDialogDiscountProduct,
    showDialogCostProductShop,
    showUpdateDialog,
    showDialogFeature,
    deleteItem,
    showDialogDelete,
    onSubmit
  } = useProductApiHook();
  
  // ------------------- methods --------------------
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
          <Typography variant={'h3'} color={'secondary'}>محصولات</Typography>
          <Box display={'flex'} justifyContent={'flex-start'} gap={'1rem'}>
            <Button variant="contained" startIcon={<AddIcon/>} onClick={addProduct}>
              افزودن محصول جدید
            </Button>
            <Button variant="contained" color={'success'} startIcon={<AddIcon/>} onClick={showDialogCostProductShop}>
              افزودن قیمت به محصولات فروشگاه
            </Button>
          </Box>
        </HeaderPage>
        <Card>
          <Box padding={2}>
            <FilterTable data={dataFilter} onChangeField={onChangeFilter} onSend={getProductsApi}/>
          </Box>
          <CardContent>
            <TableList headerCells={ProductTableHeader}>
              {products ? (
                products?.map((item, index) => (
                  <TableRow key={item.pkId}>
                    <TableCell
                      align="center">{getRowPerItem(index, paginationModel.page, paginationModel.perPage)}</TableCell>
                    <TableCell align="center">{item.itemCode}</TableCell>
                    <TableCell align="center">{item.name}</TableCell>
                    <TableCell align="center">{item.brand}</TableCell>
                    <TableCell align="center">{item.type}</TableCell>
                    <TableCell align="center">{item.barcode}</TableCell>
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
                      <Grid container spacing={'10px'}>
                        <Grid item sm={6} lg={4}>
                          <Tooltip arrow title="ویرایش محصول">
                            <IconButton color="secondary" onClick={() => showUpdateDialog(item)}>
                              <EditIcon/>
                            </IconButton>
                          </Tooltip>
                        </Grid>
                        {/* <Grid item sm={6} lg={4}>*/}
                        {/*  <Tooltip arrow title="تعیین قیمت">*/}
                        {/*    <IconButton color="success" onClick={() => showDialogDelete(item)}>*/}
                        {/*      <AttachMoneyIcon/>*/}
                        {/*    </IconButton>*/}
                        {/*  </Tooltip>*/}
                        {/* </Grid>*/}
                        {/* <Grid item sm={6} lg={4}>*/}
                        {/*  <Tooltip arrow title="تعیین تخفیف">*/}
                        {/*    <IconButton color="info" onClick={() => showDialogDelete(item)}>*/}
                        {/*      <DiscountIcon/>*/}
                        {/*    </IconButton>*/}
                        {/*  </Tooltip>*/}
                        {/* </Grid>*/}
                        <Grid item sm={6} lg={4}>
                          <Tooltip arrow title="اضافه کردن قیمت">
                            <IconButton color="secondary" onClick={() => showDialogCostProduct(item)}>
                              <AutoFixHighIcon/>
                            </IconButton>
                          </Tooltip>
                        </Grid>
                        <Grid item sm={6} lg={4}>
                          <Tooltip arrow title="اضافه کردن تخفیف">
                            <IconButton color="secondary" onClick={() => showDialogDiscountProduct(item)}>
                              <AutoFixHighIcon/>
                            </IconButton>
                          </Tooltip>
                        </Grid>
                        <Grid item sm={6} lg={4}>
                          <Tooltip arrow title="اضافه کردن ویژگی">
                            <IconButton color="secondary" onClick={() => showDialogFeature(item)}>
                              <AutoFixHighIcon/>
                            </IconButton>
                          </Tooltip>
                        </Grid>
                        <Grid item sm={6} lg={4}>
                          <Tooltip arrow title="حذف محصول">
                            <IconButton color="secondary" onClick={() => showDialogDelete(item)}>
                              <DeleteIcon/>
                            </IconButton>
                          </Tooltip>
                        </Grid>
                      </Grid>
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRowsLoader rowsNum={10} column={4}/>
              )}
            </TableList>
            {products.length > 0 &&
              <Box position={'relative'}>
                {products.length > 0 &&
                  <Box position={'relative'}>
                    <CustomPagination pageCount={pageCount} pagination={paginationModel}
                      onChangePage={onchangePagination}/>
                  </Box>}
              </Box>}
          </CardContent>
        </Card>
      </Box>
      <DialogProduct open={openDialog} setOpenDialog={setOpenDialog}
        selectedItem={selectedItem as IProduct}
        productsType={productsType}
        productsBrand={productsBrand}
        onChange={onSubmit}
      />
      <DialogUpdateProduct open={openUpdateDialog} setOpenDialog={setOpenUpdateDialog}
        selectedItem={selectedItem as IUpdateProductProfile} onChange={onSubmit}/>
      
      <DialogUpdateFeature open={openFeatureDialog} setOpenDialog={setOpenFeatureDialog}
        selectedItem={selectedItem as IFeatureProduct} onChange={onSubmit}/>
      
      <DialogUpdateCostProduct open={openUpdateCostProductDialog} setOpenDialog={setOpenUpdateCostProductDialog}
        selectedItem={selectedItem as ICostProduct} onChange={onSubmit}/>
      
      <DialogUpdateDiscountProduct open={openUpdateDiscountProductDialog}
        setOpenDialog={setOpenUpdateDiscountProductDialog}
        selectedItem={selectedItem as IDiscountProduct} onChange={onSubmit}/>
      
      <DialogInsertCostProductForShop open={openInsertCostProductShopDialog}
        setOpenDialog={setOpenInsertCostProductShopDialog}
        selectedItem={selectedItem as IInsertCostProductForShop} shops={shops}
        onChange={onSubmit}/>
      
      <Dialog
        sx={{'& .MuiDialog-paper': {width: '350px'}}}
        maxWidth="sm"
        onClose={() => setDeleteDialog(false)}
        open={deleteDialog}
      >
        <DialogTitle>{` حذف محصول ${(selectedItem as IProduct).name} `}</DialogTitle>
        <DialogContent dividers>
          <Typography variant={'h4'} color={colors.error.dark}>
            آیا از حذف این محصول اطمینان دارید؟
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
  )
  ;
  
};

export default Product;
