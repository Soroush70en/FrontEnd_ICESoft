// material
import Container from '@mui/material/Container';
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import TableRow from '@mui/material/TableRow';
import TableCell from '@mui/material/TableCell';

// icons
// in base theme
import TableList from '@/core/components/table-list';
import TableRowsLoader from '@/core/components/table-skeleton';
import CustomPagination from '@/core/components/pagination';

// module
import FilterTable from '@/core/components/filter/FilterTable.tsx';
import {getRowPerItem} from '@/core/helper';
import {ChangeEvent} from 'react';
import useTemplateApiHook from '@/app/modules/templates/core/hook/useTemplateApiHook.ts';
import {TemplateTableHeader} from '@/app/modules/templates/core/content';
import Typography from '@mui/material/Typography';
import {HeaderPage} from '@/core/styled';
import FilterIcon from '@/core/components/filter/FilterIcon.tsx';
import DialogPreviewImage from '@/app/modules/templates/core/components/DialogPreviewImage.tsx';


const Templates = () => {
  
  // ------------------------- useHook --------------------------------
  const {
    openFilterBox,
    openDialogImage,
    image,
    pageCount,
    templates,
    payload,
    setPayload,
    setOpenDialogImage,
    setOpenFilterBox,
    dataFilter,
    paginationModel,
    setPaginationModel,
    showDialog,
    getTemplatesApi
  } = useTemplateApiHook();
  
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
      <Box padding={'2rem 0'}>
        <HeaderPage>
          <Typography variant={'h3'} color={'secondary'}>قالب ها</Typography>
        </HeaderPage>
        <Card>
          <FilterIcon openFilterBox={openFilterBox} setOpenFilterBox={setOpenFilterBox}/>
          <Box maxHeight={openFilterBox ? '500px' : '0px'} overflow={'hidden'}
               sx={{transition: 'all 0.5s ease-in-out'}}>
            <FilterTable data={dataFilter} onChangeField={onChangeFilter} onSend={getTemplatesApi}/>
          </Box>
          <CardContent>
            <TableList headerCells={TemplateTableHeader}>
              {templates ? (
                templates?.map((item, index) => (
                  <TableRow key={item.pkId}>
                    <TableCell
                      align="center">{getRowPerItem(index, paginationModel.page, paginationModel.perPage)}</TableCell>
                    <TableCell align="center">
                      <Box width={'100%'} borderRadius={'5px'} display={'flex'} alignItems={'center'}
                           justifyContent={'center'} sx={{cursor: 'pointer'}} onClick={() => showDialog(item.preview)}>
                        <img width={80} height={80} src={`data:image/png;base64,${item.preview}`}
                             alt={'template image'}/>
                      </Box>
                    </TableCell>
                    <TableCell align="center">{item.name}</TableCell>
                    <TableCell align="center">{item.model.brand}</TableCell>
                    <TableCell align="center">{item.model.title}</TableCell>
                    <TableCell align="center">{item.model.palet}</TableCell>
                    <TableCell align="center">{item.model.resolution}</TableCell>
                    <TableCell align="center">{item.state ? 'فعال' : 'غیر فعال'}</TableCell>
                    <TableCell align="center">{item.createAt}</TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRowsLoader rowsNum={10} column={4}/>
              )}
            </TableList>
            {templates.length > 0 &&
              <Box position={'relative'}>
                <CustomPagination pageCount={pageCount} pagination={paginationModel}
                                  onChangePage={onchangePagination}/>
              </Box>}
          </CardContent>
        </Card>
        <DialogPreviewImage open={openDialogImage} setOpenDialog={setOpenDialogImage} image={image}/>
      </Box>
    </Container>
  );
};

export default Templates;
