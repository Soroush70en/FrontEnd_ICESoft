import Container from '@mui/material/Container';
import Box from '@mui/material/Box';
import AddIcon from '@mui/icons-material/Add';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Stack from '@mui/material/Stack';
import {useContext, useEffect, useState} from 'react';
import DialogBrand from '@/app/modules/brands/pages/components/DialogBrand.tsx';
import {useMutation} from '@tanstack/react-query';
import {apis} from '@/app/modules/brands/core/service';
import {IBrands} from '@/app/modules/brands/core/model';
import TableList from '@/core/components/table-list';
import TableRow from '@mui/material/TableRow';
import TableCell from '@mui/material/TableCell';
import {BrandTableHeader, initBrand} from '@/app/modules/brands/core/content';
import TableRowsLoader from '@/core/components/table-skeleton';
import IconButton from '@mui/material/IconButton';
import Tooltip from '@mui/material/Tooltip';
import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';
import {TotalPaginationStyled} from '@/core/styled';
import {SnackbarOptionContext} from '@/core/context/Snackbar.tsx';
import DialogTitle from '@mui/material/DialogTitle';
import Dialog from '@mui/material/Dialog';
import DialogContent from '@mui/material/DialogContent';
import Typography from '@mui/material/Typography';
import DialogActions from '@mui/material/DialogActions';
import {colors} from '@/core/theme/schemes/colors.ts';


const Brands = () => {
  
  // ------------------------- variables --------------------------------
  const [openDialog, setOpenDialog] = useState<boolean>(false);
  const [deleteDialog, setDeleteDialog] = useState<boolean>(false);
  const [mode, setMode] = useState<'Insert' | 'Update'>('Insert');
  const [selectedItem, setSelectedItem] = useState<Omit<IBrands, 'createAt' | 'createdAt'>>(initBrand);
  const [paginationModel, setPaginationModel] = useState<{
    page: number,
    perPage: number,
    total: number
  }>({
    page: 0,
    perPage: 10,
    total: 0
  });
  const [pageCount, setPageCount] = useState<number>(1);
  const [rows, setRows] = useState<IBrands[] | []>([]);
  
  // ------------------------- context --------------------------------
  const {setSnackbarOption} = useContext(SnackbarOptionContext);
  
  // ------------------------- mutation --------------------------------
  const {mutate: getBrand} = useMutation(apis.brands.getBrands);
  const {mutate: deleteBrand} = useMutation(apis.brands.deleteBrand);
  
  // ------------------------- methods --------------------------------
  const getBrands = () => {
    const payload = {
      title: null,
      itemCode: null,
      state: true,
      page: paginationModel.page,
      perPage: paginationModel.perPage
    };
    getBrand({...payload}, {
      onSuccess: (response) => {
        setRows(response.data?.data?.data);
        setPageCount(Math.ceil(response.data?.data?.paginate?.total / paginationModel.perPage));
        setPaginationModel({
          page: response.data?.data?.paginate?.page,
          perPage: response.data?.data?.paginate?.perPage,
          total: response.data?.data?.paginate?.total
        });
      }
    });
  };
  
  const addBrand = () => {
    setMode('Insert');
    setOpenDialog(true);
  };
  
  const updateBrand = (item: IBrands) => {
    setMode('Update');
    setSelectedItem({
      pkId: item.pkId,
      title: item.title,
      description: item.description,
      state: item.state
    });
    setOpenDialog(true);
  };
  
  const onSubmit = (title: string) => {
    setOpenDialog(false);
    getBrands();
    setSnackbarOption({
      isShow: true,
      title: title
    });
  };
  
  const showDialogDelete = (item: IBrands) => {
    setDeleteDialog(true);
    setSelectedItem(item);
  };
  const deleteItem = () => {
    if (selectedItem?.pkId) {
      deleteBrand(selectedItem.pkId, {
        onSuccess: () => {
          setSnackbarOption({
            isShow: true,
            title: `  برند${selectedItem.title}با موفقیت حذف شد  `
          });
          setDeleteDialog(false);
          getBrands();
        }
      });
    }
  };
  
  // ------------------------- useEffects --------------------------------
  useEffect(() => {
    getBrands();
  }, [paginationModel.page]);
  
  // ------------------------- dom --------------------------------
  return (
    <Container maxWidth="xl">
      <Box padding={'2rem 0'}>
        <Card>
          <Stack padding={2}>
            <Box width={'100%'} display={'flex'} justifyContent={'flex-end'}>
              <Button variant="contained" startIcon={<AddIcon/>} onClick={addBrand}>
                افزودن برند جدید
              </Button>
            </Box>
          </Stack>
          <CardContent>
            <TableList headerCells={BrandTableHeader}>
              {rows ? (
                rows?.map((item) => (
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
            <TotalPaginationStyled
              count={pageCount}
              page={paginationModel.page}
              onChange={getBrands}
            />
          </CardContent>
        </Card>
      </Box>
      <DialogBrand open={openDialog} setOpenDialog={setOpenDialog} mode={mode}
        selectedItem={mode === 'Insert' ? initBrand : selectedItem}
        onChange={onSubmit}
        onError={() => setOpenDialog(false)}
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
