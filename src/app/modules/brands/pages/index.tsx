import Container from '@mui/material/Container';
import Box from '@mui/material/Box';
import AddIcon from '@mui/icons-material/Add';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Stack from '@mui/material/Stack';
import {useEffect, useState} from 'react';
import DialogBrand from '@/app/modules/brands/pages/components/DialogBrand.tsx';
import {useMutation} from '@tanstack/react-query';
import {apis} from '@/app/modules/brands/core/service';
import {IBrands} from '@/app/modules/brands/core/model';
import {GridRowsProp} from '@mui/x-data-grid';
import TableList from '@/core/components/table-list';
import Pagination from '@/core/components/pagination';
import TableRow from '@mui/material/TableRow';
import TableCell from '@mui/material/TableCell';
import {BrandTableHeader} from '@/app/modules/brands/core/content';
import TableRowsLoader from '@/core/components/table-skeleton';
import IconButton from '@mui/material/IconButton';
import Tooltip from '@mui/material/Tooltip';
import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';


const Brands = () => {
  const [isOpen, setOpen] = useState<boolean>(false);
  const [paginationModel, setPaginationModel] = useState<{ page: number, perPage: number, total: number }>({
    page: 0,
    perPage: 10,
    total: 0
  });
  const [pageCount, setPageCount] = useState<number>(1);
  const [rows, setRows] = useState<GridRowsProp>([]);
  const {mutate: getBrand} = useMutation(apis.brands.getBrands);
  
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
        setRows(response.data?.data?.data?.map((item: IBrands) => {
          return {
            id: item.pkId,
            itemCode: item.itemCode,
            title: item.title,
            description: item.description,
            state: item.state,
            createAt: item.createAt,
            createdAt: item.createdAt
          };
        }));
        setPaginationModel({
          page: response.data?.data?.paginate?.page,
          perPage: response.data?.data?.paginate?.perPage,
          total: response.data?.data?.paginate?.total
        });
        console.log(response.data.data.paginate?.total, paginationModel.perPage);
        setPageCount(Math.ceil(response.data?.data?.paginate?.total / paginationModel.perPage));
      }
    });
  };
  useEffect(() => {
    getBrands();
  }, [paginationModel.perPage, paginationModel.page]);
  return (
    <Container maxWidth="xl">
      <Box padding={'2rem 0'}>
        <Card>
          <Stack padding={2}>
            <Box width={'100%'} display={'flex'} justifyContent={'flex-end'}>
              <Button variant="contained" startIcon={<AddIcon/>} onClick={() => setOpen(true)}>
                افزودن برند جدید
              </Button>
            </Box>
          </Stack>
          <CardContent>
            <TableList headerCells={BrandTableHeader}>
              {rows ? (
                rows?.map((row) => (
                  <TableRow key={row.id}>
                    <TableCell align="center">{row.itemCode}</TableCell>
                    <TableCell align="center">{row.title}</TableCell>
                    <TableCell align="center">{row.description}</TableCell>
                    <TableCell align="center">{row.state ? 'فعال' : 'غیر فعال'}</TableCell>
                    <TableCell align="center">{row.createAt}</TableCell>
                    <TableCell align="center">
                      <Box>
                        <Tooltip arrow title="ویرایش برند">
                          <IconButton color="warning" onClick={() => console.log('')}>
                            <EditIcon/>
                          </IconButton>
                        </Tooltip>
                        <Tooltip arrow title="حذف برند">
                          <IconButton color="error" onClick={() => console.log('')}>
                            <DeleteIcon/>
                          </IconButton>
                        </Tooltip>
                      </Box>
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRowsLoader rowsNum={10} column={4}/>
              )}
            </TableList>
            <Pagination
              pageCount={pageCount}
              paginationModel={paginationModel}
              setPaginationModel={setPaginationModel}
              onPageChange={getBrands}/>
          </CardContent>
        </Card>
        <DialogBrand isOpen={isOpen} setOpen={setOpen}/>
      </Box>
    </Container>
  )
  ;
};

export default Brands;
