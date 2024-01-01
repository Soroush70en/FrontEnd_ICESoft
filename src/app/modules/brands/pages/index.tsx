import Container from '@mui/material/Container';
import Box from '@mui/material/Box';
import AddIcon from '@mui/icons-material/Add';
import DownloadIcon from '@mui/icons-material/Download';
import CloudUploadIcon from '@mui/icons-material/CloudUpload';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Stack from '@mui/material/Stack';
import {useState} from 'react';
import DialogBrand from '@/app/modules/brands/pages/components/DialogBrand.tsx';
import {IBrands} from '@/app/modules/brands/core/model/brand.ts';
import TableList from '@/core/components/table-list';
import TableRow from '@mui/material/TableRow';
import TableCell from '@mui/material/TableCell';
import {BrandTableHeader, initBrand} from '@/app/modules/brands/core/content/brand.ts';
import TableRowsLoader from '@/core/components/table-skeleton';
import IconButton from '@mui/material/IconButton';
import Tooltip from '@mui/material/Tooltip';
import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';
import DialogTitle from '@mui/material/DialogTitle';
import Dialog from '@mui/material/Dialog';
import DialogContent from '@mui/material/DialogContent';
import Typography from '@mui/material/Typography';
import DialogActions from '@mui/material/DialogActions';
import {colors} from '@/core/theme/schemes/colors.ts';
import {IPagination} from '@/core/models';
import CustomPagination from '@/core/components/pagination';
import useApiHook from '@/app/modules/brands/core/hook/useBrandApiHook.ts';
import {VisuallyHiddenInput} from '@/core/styled';

const Brands = () => {
  
  // ------------------------- variables --------------------------------
  const [openDialog, setOpenDialog] = useState<boolean>(false);
  const [deleteDialog, setDeleteDialog] = useState<boolean>(false);
  const [mode, setMode] = useState<'Insert' | 'Update'>('Insert');
  const [selectedItem, setSelectedItem] = useState<Omit<IBrands, 'createAt' | 'createdAt'>>(initBrand);
  const [paginationModel, setPaginationModel] = useState<IPagination>({
    page: 0,
    perPage: 10,
    total: 0
  });
  const [pageCount, setPageCount] = useState<number>(1);
  const [brands, setBrands] = useState<IBrands[] | []>([]);
  
  // ------------------------- useHook --------------------------------
  const {
    addBrand,
    updateBrand,
    deleteItem,
    showDialogDelete,
    onSubmit,
    downloadExcelTemplate,
    changeFile
  } = useApiHook({
    setOpenDialog,
    setDeleteDialog,
    setMode, selectedItem,
    setSelectedItem,
    paginationModel,
    setPaginationModel,
    setPageCount,
    setBrands
  });
  // ------------------------- dom --------------------------------
  return (
    <Container maxWidth="xl">
      <Box padding={'2rem 0'}>
        <Card>
          <Stack padding={2}>
            <Box width={'100%'} display={'flex'} justifyContent={'flex-end'} gap={'1rem'}>
              <Button variant="contained" startIcon={<AddIcon/>} onClick={addBrand}>
                افزودن برند جدید
              </Button>
              <Button variant="contained" color={'success'} startIcon={<DownloadIcon/>} onClick={downloadExcelTemplate}>
                دانلود تمپلیت اکسل
              </Button>
            </Box>
          </Stack>
          <CardContent>
            <TableList headerCells={BrandTableHeader}>
              {brands ? (
                brands?.map((item) => (
                  <TableRow key={item.pkId}>
                    <TableCell align="center">{item.itemCode}</TableCell>
                    <TableCell align="center">{item.title}</TableCell>
                    <TableCell align="center">{item.description}</TableCell>
                    <TableCell align="center">{item.state ? 'فعال' : 'غیر فعال'}</TableCell>
                    <TableCell align="center">{item.createAt}</TableCell>
                    <TableCell align="center">
                      <Tooltip arrow title="ویرایش برند">
                        <IconButton color="warning" onClick={() => updateBrand(item)}>
                          <EditIcon/>
                        </IconButton>
                      </Tooltip>
                      <Tooltip arrow title="حذف برند">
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
            {brands.length > 0 &&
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
              </Box>}
          </CardContent>
        </Card>
      </Box>
      <DialogBrand open={openDialog} setOpenDialog={setOpenDialog} mode={mode}
        selectedItem={mode === 'Insert' ? initBrand : selectedItem}
        onChange={onSubmit}
      />
      
      <Dialog
        sx={{'& .MuiDialog-paper': {width: '350px'}}}
        maxWidth="sm"
        onClose={() => setDeleteDialog(false)}
        open={deleteDialog}
      >
        <DialogTitle>{` حذف برند${selectedItem.title}`}</DialogTitle>
        <DialogContent dividers>
          <Typography variant={'h4'} color={colors.error.dark}>
            آیا از حذف این برند اطمینان دارید؟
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
