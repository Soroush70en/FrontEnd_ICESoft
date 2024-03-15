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
import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';
import AutoFixHighIcon from '@mui/icons-material/AutoFixHigh';
import SellIcon from '@mui/icons-material/Sell';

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
  ICostProduct,
  ICostProductForShop,
  IDiscountProduct,
  IDiscountProductForShop,
  IFeatureProduct,
  IInsertCostProductForShop,
  IProduct,
  IUpdateProductProfile
} from '@/app/modules/products/core/model/product.ts';
import DialogUpdateProduct from '@/app/modules/products/core/components/DialogUpdateProduct.tsx';
import DialogUpdateFeature from '@/app/modules/products/core/components/DialogUpdateFeature.tsx';
import {ChangeEvent} from 'react';
import FilterTable from '@/core/components/filter/FilterTable.tsx';
import DialogUpdateCostProduct from '@/app/modules/products/core/components/DialogUpdateCostProduct.tsx';
import DialogInsertCostProductForShop from '@/app/modules/products/core/components/DialogInsertCostProductForShop.tsx';
import DialogUpdateDiscountProduct from '@/app/modules/products/core/components/DialogUpdateDiscountProduct.tsx';
import {baseUrl} from '@/core/services';
import UploadFileDialog from '@/core/components/modal/UploadFileDialog.tsx';
import Stack from '@mui/material/Stack';
import DialogUpdateCostProductForShop from '@/app/modules/products/core/components/DialogUpdateCostProductForShop.tsx';
import DialogUpdateDiscountProductForShop
  from '@/app/modules/products/core/components/DialogUpdateDiscountProductForShop.tsx';
import FilterIcon from '@/core/components/filter/FilterIcon.tsx';

const Product = () => {
  
  // ------------------------- useHook --------------------------------
  const {
    openFilterBox,
    openDialog,
    openUpdateDialog,
    openFeatureDialog,
    openInsertCostProductShopDialog,
    openUpdateCostProductDialog,
    openUpdateDiscountProductDialog,
    openUploadInsertProduct,
    openUploadCostProduct,
    openUploadDiscountProduct,
    openUploadOptionProduct,
    openUpdateCostProductForShop,
    openUpdateDiscountProductForShop,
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
    setOpenInsertCostProductShopDialog,
    setOpenUpdateCostProductDialog,
    setOpenUpdateDiscountProductDialog,
    setOpenUploadInsertProduct,
    setOpenUploadCostProduct,
    setOpenUploadDiscountProduct,
    setOpenUploadOptionProduct,
    setOpenUpdateCostProductForShop,
    setOpenUpdateDiscountProductForShop,
    selectedItem,
    setFile,
    setOpenFilterBox,
    setDeleteDialog,
    deleteItem,
    showDialogDelete,
    showDialogProductShop,
    showUploadInsertProduct,
    showUploadCostProduct,
    showUploadDiscountProduct,
    showUploadOptionProduct,
    onSubmit,
    showUpdateDialog,
    showDialogFeature,
    addProduct,
    getProductsApi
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
        <Stack gap={3} mb={3}>
          <Typography variant={'h3'} color={'secondary'}>محصولات</Typography>
          <Box display={'flex'} justifyContent={'flex-start'} flexWrap={'wrap'} gap={'1rem'}>
            <Button variant="contained" size={'small'} color={'primary'}
                    onClick={addProduct}>
              افزودن محصول جدید
            </Button>
            
            <Button variant="contained" size={'small'} color={'secondary'}
                    onClick={showUploadInsertProduct}>
              آپلود اکسل ایجاد محصول
            </Button>
            
            <Button variant="contained" size={'small'} color={'secondary'}
                    onClick={showUploadCostProduct}>
              آپلود اکسل آپدیت قیمت ها
            </Button>
            
            <Button variant="contained" size={'small'} color={'secondary'}
                    onClick={showUploadDiscountProduct}>
              آپلود اکسل آپدیت تخیف ها
            </Button>
            
            <Button variant="contained" size={'small'} color={'secondary'}
                    onClick={showUploadOptionProduct}>
              آپلود اکسل آپدیت آپشن ها
            </Button>
          
          </Box>
        </Stack>
        <Card>
          <FilterIcon openFilterBox={openFilterBox} setOpenFilterBox={setOpenFilterBox}/>
          <Box maxHeight={openFilterBox ? '500px' : '0px'} overflow={'hidden'}
               sx={{transition: 'all 0.5s ease-in-out'}}>
            <FilterTable data={dataFilter} onChangeField={onChangeFilter} onSend={getProductsApi}/>
          </Box>
          <CardContent>
            <TableList headerCells={ProductTableHeader}>
              {products ? (
                products?.map((item, index) => (
                  <TableRow key={item.pkId}>
                    <TableCell
                      align="center">{getRowPerItem(index, paginationModel.page, paginationModel.perPage)}</TableCell>
                    {/*<TableCell align="center">{item.itemCode}</TableCell>*/}
                    <TableCell align="center">{item.barcode}</TableCell>
                    <TableCell align="center">{item.productName}</TableCell>
                    <TableCell align="center">{item.brandName}</TableCell>
                    <TableCell align="center">{item.shopName || '---'}</TableCell>
                    <TableCell align="center">{item.typeName}</TableCell>
                    <TableCell align="center">{item.realCost?.toLocaleString()}</TableCell>
                    <TableCell align="center">{item.discart}</TableCell>
                    <TableCell align="center">{item.costWithDiscart?.toLocaleString()}</TableCell>
                    <TableCell align="center">
                      <Tooltip title={item.description}>
                        <Typography>
                          {item.description.length > 20 ? item.description.substring(0, 20) + '...' : item.description || '---'}
                        </Typography>
                      </Tooltip>
                    </TableCell>
                    <TableCell align="center">{item.state ? 'فعال' : 'غیر فعال'}</TableCell>
                    <TableCell align="center">{item.createAt}</TableCell>
                    <TableCell align="center">
                      <Grid container spacing={'10px'}>
                        <Grid item sm={6} lg={3}>
                          <Tooltip arrow title="ویرایش محصول">
                            <IconButton color="secondary" onClick={() => showUpdateDialog(item)}>
                              <EditIcon/>
                            </IconButton>
                          </Tooltip>
                        </Grid>
                        <Grid item sm={6} lg={3}>
                          <Tooltip arrow title="اضافه کردن ویژگی">
                            <IconButton color="secondary" onClick={() => showDialogFeature(item)}>
                              <AutoFixHighIcon/>
                            </IconButton>
                          </Tooltip>
                        </Grid>
                        <Grid item sm={6} lg={3}>
                          <Tooltip arrow title="تخصیص محصول به شعبه">
                            <IconButton color="secondary" disabled={!!item.shopId}
                                        onClick={() => showDialogProductShop(item)}>
                              <SellIcon/>
                            </IconButton>
                          </Tooltip>
                        </Grid>
                        <Grid item sm={6} lg={3}>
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
      
      <DialogUpdateCostProductForShop open={openUpdateCostProductForShop}
                                      setOpenDialog={setOpenUpdateCostProductForShop}
                                      selectedItem={selectedItem as ICostProductForShop} shops={shops}
                                      onChange={onSubmit}/>
      
      <DialogUpdateDiscountProductForShop open={openUpdateDiscountProductForShop}
                                          setOpenDialog={setOpenUpdateDiscountProductForShop}
                                          selectedItem={selectedItem as IDiscountProductForShop} shops={shops}
                                          onChange={onSubmit}/>
      
      <UploadFileDialog open={openUploadInsertProduct} setOpenDialog={setOpenUploadInsertProduct} setFile={setFile}
                        link={`${baseUrl}/Product/GetProductInsertTemplateExcel`}
                        onChange={onSubmit}/>
      
      <UploadFileDialog open={openUploadCostProduct} setOpenDialog={setOpenUploadCostProduct} setFile={setFile}
                        link={`${baseUrl}/Product/GetProductUpdateCostTemplateExcel`}
                        onChange={onSubmit}/>
      
      <UploadFileDialog open={openUploadDiscountProduct} setOpenDialog={setOpenUploadDiscountProduct} setFile={setFile}
                        link={`${baseUrl}/Product/GetProductUpdateDiscartTemplateExcel`}
                        onChange={onSubmit}/>
      
      <UploadFileDialog open={openUploadOptionProduct} setOpenDialog={setOpenUploadOptionProduct} setFile={setFile}
                        link={`${baseUrl}/Product/GetProductUpdateOptionTemplateExcel`}
                        onChange={onSubmit}/>
      
      <Dialog
        sx={{'& .MuiDialog-paper': {width: '350px'}}}
        maxWidth="sm"
        onClose={() => setDeleteDialog(false)}
        open={deleteDialog}
      >
        <DialogTitle>{` حذف محصول ${(selectedItem as IProduct).productName} `}</DialogTitle>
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
