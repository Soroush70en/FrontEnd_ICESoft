import Grid from '@mui/material/Grid';
import Filter from '@/core/components/filter/index.tsx';
import Button from '@mui/material/Button';
import {FC} from 'react';
import {IListFilter} from '@/core/models';

type Props = {
  data: any,
  onChangeField: (value: string, label: string) => void,
  onSend: () => void
}
const FilterTable: FC<Props> = ({data, onChangeField, onSend}) => {
  return (
    <Grid container my={'10px'} spacing={2} sx={{alignItems: 'center'}} padding={'0 1rem'}>
      {data?.list?.sort((a: IListFilter, b: IListFilter) => a.order - b.order).map((item: IListFilter, index: number) => (
        <Grid item xs={item.size} key={index}>
          <Filter type={item.type} fieldName={item.fieldName} pageName={data.page}
            value={data.fields[item.fieldName]} params={item.params}
            onChangeValue={onChangeField}/>
        </Grid>
      ))}
      <Grid item xs={1}>
        <Button fullWidth variant="contained" color={'success'} size={'medium'} onClick={onSend}>
          فیلتر
        </Button>
      </Grid>
    </Grid>
  );
};

export default FilterTable;