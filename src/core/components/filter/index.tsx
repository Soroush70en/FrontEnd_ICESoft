import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import {useState} from 'react';
import useFilterData from '@/core/hook/useFilterData.ts';
import FormControl from '@mui/material/FormControl';
import InputLabel from '@mui/material/InputLabel';
import Select from '@mui/material/Select';
import MenuItem from '@mui/material/MenuItem';

type Props = {
  type: string,
  fieldName: string,
  pageName: string,
  value: any,
  params: object,
  onChangeValue: (value: string, fieldName: string) => void
}
const Filter = ({type, fieldName, pageName, value, params, onChangeValue}: Props) => {
  const [selectValue, setSelectValue] = useState(value ?? true);
  const dataField = useFilterData({fieldName, pageName, dataParams: params});
  
  const onChangeData = (val: any) => {
    setSelectValue(val);
    onChangeValue(val, fieldName);
  };
  
  const filter = () => {
    if (dataField) {
      if (type === 'INPUT')
        return inputField();
      else
        return selectField();
    } else {
      return (
        <TextField/>
      );
    }
  };
  const inputField = () => {
    return (
      <TextField
        label={dataField.title}
        color="secondary"
        variant="outlined"
        onInput={(e) => onChangeValue((e.target as HTMLInputElement).value, fieldName)}
      />
    );
  };
  
  const selectField = () => {
    return (
      <FormControl fullWidth>
        <InputLabel>{dataField.title}</InputLabel>
        <Select
          label={dataField.title}
          value={selectValue}
          onChange={(e) => onChangeData((e.target as HTMLInputElement).value)}
        
        >
          {dataField?.data?.map((item: any, index: number) => (
            <MenuItem
              value={item.pkId}
              key={index}>{item.title ? item.title : item.name}</MenuItem>
          ))}
        </Select>
      </FormControl>
    );
  };
  return (
    <Box>
      {filter()}
    </Box>
  );
};

export default Filter;