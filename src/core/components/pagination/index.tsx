import PaginationItem from '@mui/material/PaginationItem';
import KeyboardArrowRightIcon from '@mui/icons-material/KeyboardArrowRight';
import KeyboardArrowLeftIcon from '@mui/icons-material/KeyboardArrowLeft';
import {TotalPaginationStyled} from '@/core/styled';
import Box from '@mui/material/Box';
import {ChangeEvent, FC} from 'react';
import {IPagination} from '@/core/models';


type Props = {
  pageCount: number,
  pagination: IPagination,
  onChangePage: (_event: ChangeEvent<unknown>, page: number) => void
}
const CustomPagination: FC<Props> = ({pageCount, pagination, onChangePage}) => {
  return (
    <Box>
      <TotalPaginationStyled
        count={pageCount}
        page={pagination.page}
        renderItem={item => (
          <PaginationItem
            components={{previous: KeyboardArrowRightIcon, next: KeyboardArrowLeftIcon}}
            {...item}
          />
        )}
        onChange={onChangePage}
      />
    </Box>
  );
};
export default CustomPagination;