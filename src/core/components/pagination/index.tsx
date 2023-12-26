import {TotalPaginationStyled} from '@/core/styled';
import Stack from '@mui/material/Stack';
import {Dispatch, FC, SetStateAction} from 'react';
import {PaginationModel} from '@/core/models';


type Props = {
  pageCount: number,
  paginationModel: PaginationModel,
  setPaginationModel: Dispatch<SetStateAction<PaginationModel>>
  onPageChange: () => void
}
const Pagination: FC<Props> = ({pageCount, paginationModel, setPaginationModel, onPageChange}) => {
  return (
    <Stack padding="10px">
      <TotalPaginationStyled
        count={pageCount}
        page={paginationModel.page}
        onPageChange={onPageChange}
        rowsPerPage={paginationModel.perPage}
        labelRowsPerPage={': تعداد ردیف'}
        labelDisplayedRows={() => `${paginationModel.page} از ${pageCount} تا`}
        onRowsPerPageChange={(e) => setPaginationModel({
          ...paginationModel,
          perPage: +e.target.value
        })}
      />
    </Stack>
  )
}
export default Pagination