import {FC} from 'react';
import TableRow from '@mui/material/TableRow';
import TableCell from '@mui/material/TableCell';
import TableHead from '@mui/material/TableHead';
import {IHeader, IHeaderCell} from './model';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import QuestionAnswerIcon from '@mui/icons-material/QuestionAnswer';
import Tooltip from '@mui/material/Tooltip';
import IconButton from '@mui/material/IconButton';

const HeaderListTable: FC<IHeader> = ({headerCells}) => {
  return (
    <TableHead>
      <TableRow>
        {headerCells.map((headerCell: IHeaderCell) => (
          <TableCell
            key={headerCell.id}
            align={
              headerCell.textAlign as
                | 'center'
                | 'left'
                | 'right'
                | 'justify'
                | 'inherit'
                | undefined
            }
          >
            <Box
              display={headerCell.tooltip ? 'flex' : 'block'}
              alignItems="center"
              justifyContent={headerCell.textAlign}
            >
              {headerCell.label}
              {headerCell.tooltip && (
                <Tooltip
                  sx={{padding: '10px'}}
                  title={
                    <Typography
                      variant="caption"
                      color={(theme) =>
                        (theme.palette.secondary.dark)
                      }
                    >
                      {headerCell.tooltip}
                    </Typography>
                  }
                  arrow
                >
                  <IconButton
                    sx={{width: '18px', height: '18px', marginLeft: '5px'}}
                  >
                    <QuestionAnswerIcon/>
                  </IconButton>
                </Tooltip>
              )}
            </Box>
          </TableCell>
        ))}
      </TableRow>
    </TableHead>
  );
};

export default HeaderListTable;
