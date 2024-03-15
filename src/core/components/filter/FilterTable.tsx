import Grid from '@mui/material/Grid';
import Filter from '@/core/components/filter';
import Button from '@mui/material/Button';
import {FC, useContext} from 'react';
import {IListFilter} from '@/core/models';
import {UserContext} from '@/core/context/UserContext.tsx';

type Props = {
  data: any,
  onChangeField: (value: string, label: string) => void,
  onSend: () => void
}
const FilterTable: FC<Props> = ({data, onChangeField, onSend}) => {
  const {user} = useContext(UserContext);
  return (
    <Grid container my={'10px'} spacing={2} sx={{alignItems: 'center'}} padding={'0 1rem'}>
      {data?.list?.sort((a: IListFilter, b: IListFilter) => a.order - b.order).map((item: IListFilter, index: number) => (
        !item.hide.find(row => row === user.role.roleName) &&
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