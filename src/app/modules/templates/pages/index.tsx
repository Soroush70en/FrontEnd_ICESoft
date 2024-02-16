// material
import Container from '@mui/material/Container';
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Stack from '@mui/material/Stack';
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


const Templates = () => {
  
  // ------------------------- useHook --------------------------------
  const {
    templates,
    pageCount,
    payload,
    setPayload,
    dataFilter,
    paginationModel,
    setPaginationModel,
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
          <Typography variant={'h3'} color={'secondary'}>تمپلیت ها</Typography>
        </HeaderPage>
        <Card>
          <Stack padding={2} gap={2}>
            <FilterTable data={dataFilter} onChangeField={onChangeFilter} onSend={getTemplatesApi}/>
          </Stack>
          <CardContent>
            <TableList headerCells={TemplateTableHeader}>
              {templates ? (
                templates?.map((item, index) => (
                  <TableRow key={item.pkId}>
                    <TableCell
                      align="center">{getRowPerItem(index, paginationModel.page, paginationModel.perPage)}</TableCell>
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
      </Box>
    </Container>
  );
};

export default Templates;
