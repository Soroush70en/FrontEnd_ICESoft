import {FieldType} from '@/core/models';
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
  const [inputValue, setInputValue] = useState<string>(value);
  const [selectValue, setSelectValue] = useState<number>(value);
  const dataField = useFilterData({fieldName, pageName, dataParams: params});
  
  const onChangeData = (type: FieldType, val: any) => {
    if (type === FieldType.INPUT)
      setInputValue(val);
    else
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
        <TextField size={'small'}/>
      );
    }
  };
  const inputField = () => {
    return (
      <TextField
        label={dataField.title}
        color="secondary"
        variant="outlined"
        size={'small'}
        value={inputValue}
        onInput={(e) => onChangeData(FieldType.INPUT, (e.target as HTMLInputElement).value)}
      />
    );
  };
  
  const selectField = () => {
    return (
      <FormControl fullWidth>
        <InputLabel sx={{top: '-3px'}}>{dataField.title}</InputLabel>
        <Select
          label={dataField.title}
          value={selectValue}
          size={'small'}
          onChange={(e) => onChangeData(FieldType.SElECT, (e.target as HTMLInputElement).value)}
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