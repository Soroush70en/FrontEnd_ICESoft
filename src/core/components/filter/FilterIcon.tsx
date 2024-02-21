import FilterAltOffIcon from '@mui/icons-material/FilterAltOff';
import FilterAltIcon from '@mui/icons-material/FilterAlt';
import Box from '@mui/material/Box';
import {Dispatch, FC, SetStateAction} from 'react';

type Props = {
  openFilterBox: boolean,
  setOpenFilterBox: Dispatch<SetStateAction<boolean>>
}
const FilterIcon: FC<Props> = ({openFilterBox, setOpenFilterBox}) => {
  return (
    <Box display={'flex'} justifyContent={'flex-end'} padding={2} sx={{cursor: 'pointer'}}
      onClick={() => setOpenFilterBox(!openFilterBox)}>
      {!openFilterBox ?
        <FilterAltOffIcon color={'secondary'}/>
        :
        <FilterAltIcon color={'secondary'}/>
      }
    </Box>
  )
}

export default FilterIcon;