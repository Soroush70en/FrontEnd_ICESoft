import Grid from '@mui/material/Grid';
import Filter from '@/core/components/filter/index.tsx';
import Button from '@mui/material/Button';
import {FC} from 'react';

type Props = {
  filteredDataPage: any,
  onChangeField: (value: string, label: string) => void,
  onSend: () => void
}
const FilterTable: FC<Props> = ({filteredDataPage, onChangeField, onSend}) => {
  return (
    <Grid container my={'10px'} spacing={2} sx={{alignItems: 'center'}}>
      {filteredDataPage?.list?.map((item: any, index: number) => (
        <Grid item xs={3} key={index}>
          <Filter type={item.type} fieldName={item.fieldName} pageName={filteredDataPage.page}
            value={filteredDataPage.fields[item.fieldName]} params={item.params}
            onChangeValue={onChangeField}/>
        </Grid>
      ))}
      <Grid item xs={1}>
        <Button fullWidth variant="contained" color={'success'} size={'large'} onClick={onSend}>
          فیلتر
        </Button>
      </Grid>
    </Grid>
  );
};

export default FilterTable;