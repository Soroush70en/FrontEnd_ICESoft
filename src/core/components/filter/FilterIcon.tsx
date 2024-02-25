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
    <Box display={'flex'} justifyContent={'flex-end'} padding={2}
      onClick={() => setOpenFilterBox(!openFilterBox)}>
      <Box display={'inline-block'} sx={{cursor: 'pointer'}}>
        {!openFilterBox ?
          <FilterAltOffIcon color={'secondary'}/>
          :
          <FilterAltIcon color={'secondary'}/>
        }
      </Box>
    </Box>
  )
}

export default FilterIcon;