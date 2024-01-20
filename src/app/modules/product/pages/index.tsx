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
import DialogProduct from '@/app/modules/product/core/components/DialogProduct.tsx';
import {initProduct, ProductTableHeader} from '@/app/modules/product/core/content/product.ts';
import useProductApiHook from '@/app/modules/product/core/hook/useProductApiHook.ts';
import {getRowPerItem} from '@/core/helper';

const Product = () => {
  
  // ------------------------- useHook --------------------------------
  const {
    openDialog,
    deleteDialog,
    mode,
    pageCount,
    products,
    productsBrand,
    productsType,
    paginationModel,
    setPaginationModel,
    setOpenDialog,
    selectedItem,
    setDeleteDialog,
    addProduct,
    updateProduct,
    deleteItem,
    showDialogDelete,
    onSubmit
  } = useProductApiHook();
  // ------------------------- dom --------------------------------
  return (
    <Container maxWidth="xl">
      <Box padding={'2rem 0'}>
        <Card>
          <Stack padding={2}>
            <Box width={'100%'} display={'flex'} justifyContent={'flex-start'} gap={'1rem'}>
              <Button variant="contained" startIcon={<AddIcon/>} onClick={addProduct}>
                افزودن محصول جدید
              </Button>
            </Box>
          </Stack>
          <CardContent>
            <TableList headerCells={ProductTableHeader}>
              {products ? (
                products?.map((item, index) => (
                  <TableRow key={item.pkId}>
                    <TableCell
                      align="center">{getRowPerItem(index, paginationModel.page, paginationModel.perPage)}</TableCell>
                    <TableCell align="center">{item.itemCode}</TableCell>
                    <TableCell align="center">{item.name}</TableCell>
                    <TableCell align="center">{item.barcode}</TableCell>
                    <TableCell align="center">{item.discart.toLocaleString()}</TableCell>
                    <TableCell align="center">{item.realCost.toLocaleString()}</TableCell>
                    <TableCell align="center">{item.description}</TableCell>
                    <TableCell align="center">{item.state ? 'فعال' : 'غیر فعال'}</TableCell>
                    <TableCell align="center">{item.createAt}</TableCell>
                    <TableCell align="center">
                      <Tooltip arrow title="ویرایش محصول">
                        <IconButton color="warning" onClick={() => updateProduct(item)}>
                          <EditIcon/>
                        </IconButton>
                      </Tooltip>
                      <Tooltip arrow title="حذف محصول">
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
            {products.length > 0 &&
              <Box position={'relative'}>
                <CustomPagination pageCount={pageCount} pagination={paginationModel}
                  onChangePage={(_event, page) => setPaginationModel({
                    ...paginationModel,
                    page: page
                  })}/>
              </Box>}
          </CardContent>
        </Card>
      </Box>
      <DialogProduct open={openDialog} setOpenDialog={setOpenDialog} mode={mode}
        selectedItem={mode === 'Insert' ? initProduct : selectedItem}
        productsType={productsType}
        productsBrand={productsBrand}
        onChange={onSubmit}
      />
      
      <Dialog
        sx={{'& .MuiDialog-paper': {width: '350px'}}}
        maxWidth="sm"
        onClose={() => setDeleteDialog(false)}
        open={deleteDialog}
      >
        <DialogTitle>{` حذف محصول${selectedItem.name}`}</DialogTitle>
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
  );
};

export default Product;
