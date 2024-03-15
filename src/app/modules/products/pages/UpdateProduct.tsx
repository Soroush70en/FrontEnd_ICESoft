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
import EditIcon from '@mui/icons-material/Edit';
import AutoFixHighIcon from '@mui/icons-material/AutoFixHigh';

// in base theme
import TableList from '@/core/components/table-list';
import TableRowsLoader from '@/core/components/table-skeleton';
import CustomPagination from '@/core/components/pagination';

// module
import {getRowPerItem} from '@/core/helper';
import Grid from '@mui/material/Grid';
import {
  ICostProduct,
  ICostProductForShop,
  IDiscountProduct,
  IDiscountProductForShop
} from '@/app/modules/products/core/model/product.ts';
import {ChangeEvent} from 'react';
import FilterTable from '@/core/components/filter/FilterTable.tsx';
import DialogUpdateCostProduct from '@/app/modules/products/core/components/DialogUpdateCostProduct.tsx';
import DialogUpdateDiscountProduct from '@/app/modules/products/core/components/DialogUpdateDiscountProduct.tsx';
import Stack from '@mui/material/Stack';
import DialogUpdateCostProductForShop from '@/app/modules/products/core/components/DialogUpdateCostProductForShop.tsx';
import DialogUpdateDiscountProductForShop
  from '@/app/modules/products/core/components/DialogUpdateDiscountProductForShop.tsx';
import FilterIcon from '@/core/components/filter/FilterIcon.tsx';
import useUpdateProductApiHook from '@/app/modules/products/core/hook/useUpdateProductApiHook.ts';
import {ProductsShopTableHeader} from '@/app/modules/products/core/content/updateProduct.ts';

const UpdateProduct = () => {
  
  // ------------------------- useHook --------------------------------
  const {
    openFilterBox,
    openUpdateCostProductDialog,
    openUpdateDiscountProductDialog,
    openUpdateCostProductForShop,
    openUpdateDiscountProductForShop,
    pageCount,
    payload,
    dataFilter,
    products,
    shops,
    paginationModel,
    setPayload,
    setPaginationModel,
    setOpenUpdateCostProductDialog,
    setOpenUpdateDiscountProductDialog,
    setOpenUpdateCostProductForShop,
    setOpenUpdateDiscountProductForShop,
    selectedItem,
    setOpenFilterBox,
    showDialogCostProduct,
    showDialogDiscountProduct,
    showDialogCostProductShop,
    showDialogDiscountProductShop,
    onSubmit,
    getProductsApi
  } = useUpdateProductApiHook();
  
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
          <Typography variant={'h3'} color={'secondary'}>قیمت و تخفیف</Typography>
          <Box display={'flex'} justifyContent={'flex-start'} flexWrap={'wrap'} gap={'1rem'}>
            <Button variant="contained" size={'small'} color={'secondary'}
                    onClick={showDialogCostProduct}>
              تخصیص قیمت به محصول
            </Button>
            <Button variant="contained" size={'small'} color={'secondary'}
                    onClick={showDialogDiscountProduct}>
              تخصیص تخفیف به محصول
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
            <TableList headerCells={ProductsShopTableHeader}>
              {products ? (
                products?.map((item, index) => (
                  <TableRow key={item.pkId}>
                    <TableCell
                      align="center">{getRowPerItem(index, paginationModel.page, paginationModel.perPage)}</TableCell>
                    <TableCell align="center">{item.barcode}</TableCell>
                    <TableCell align="center">{item.productName}</TableCell>
                    <TableCell align="center">{item.brandName}</TableCell>
                    <TableCell align="center">{item.shopName || '---'}</TableCell>
                    <TableCell align="center">{item.typeName}</TableCell>
                    <TableCell align="center">{item.realCost?.toLocaleString()}</TableCell>
                    <TableCell align="center">{item.discart}</TableCell>
                    <TableCell align="center">{item.costWithDiscart?.toLocaleString()}</TableCell>
                    <TableCell align="center">{item.state ? 'فعال' : 'غیر فعال'}</TableCell>
                    <TableCell align="center">{item.createAt}</TableCell>
                    <TableCell align="center">
                      <Grid container spacing={'10px'}>
                        <Grid item sm={6} lg={4}>
                          <Tooltip arrow title="ویرایش محصول">
                            <IconButton color="secondary" onClick={() => showDialogCostProductShop(item)}>
                              <EditIcon/>
                            </IconButton>
                          </Tooltip>
                        </Grid>
                        <Grid item sm={6} lg={4}>
                          <Tooltip arrow title="اضافه کردن ویژگی">
                            <IconButton color="secondary" onClick={() => showDialogDiscountProductShop(item)}>
                              <AutoFixHighIcon/>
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
      
      <DialogUpdateCostProduct open={openUpdateCostProductDialog} setOpenDialog={setOpenUpdateCostProductDialog}
                               selectedItem={selectedItem as ICostProduct} onChange={onSubmit}/>
      
      <DialogUpdateDiscountProduct open={openUpdateDiscountProductDialog}
                                   setOpenDialog={setOpenUpdateDiscountProductDialog}
                                   selectedItem={selectedItem as IDiscountProduct} onChange={onSubmit}/>
      
      <DialogUpdateCostProductForShop open={openUpdateCostProductForShop}
                                      setOpenDialog={setOpenUpdateCostProductForShop}
                                      selectedItem={selectedItem as ICostProductForShop} shops={shops}
                                      onChange={onSubmit}/>
      
      <DialogUpdateDiscountProductForShop open={openUpdateDiscountProductForShop}
                                          setOpenDialog={setOpenUpdateDiscountProductForShop}
                                          selectedItem={selectedItem as IDiscountProductForShop} shops={shops}
                                          onChange={onSubmit}/>
    </Container>
  )
    ;
  
};

export default UpdateProduct;
