import {FieldNameType, FunctionType, IParam} from '@/core/models';
import apiService from '@/core/services';
import {useMutation} from '@tanstack/react-query';
import {useEffect, useState} from 'react';
import {getState, setDefaultInputFilter, setDefaultSelectApiFilter, setDefaultSelectFilter} from '../helper';

type Props = {
  fieldName: string,
  pageName: string,
  dataParams: object
}
const useFilterData = ({fieldName, pageName, dataParams}: Props) => {
  const [response, setResponse] = useState<any>();
  const selectFunction = (value: string) => {
    switch (value) {
    case FieldNameType.FIRST_NAME:
      return {data: setDefaultInputFilter('نام'), type: FunctionType.MANUAL};
    case FieldNameType.LAST_NAME:
      return {data: setDefaultInputFilter('نام خانوادگی'), type: FunctionType.MANUAL};
    case FieldNameType.USER_NAME:
      return {data: setDefaultInputFilter('نام کاربری'), type: FunctionType.MANUAL};
    case FieldNameType.BARCODE:
      return {data: setDefaultInputFilter('بارکد'), type: FunctionType.MANUAL};
    case FieldNameType.IP:
      return {data: setDefaultInputFilter('آی پی'), type: FunctionType.MANUAL};
    case FieldNameType.NAME:
      return {data: setDefaultInputFilter('نام'), type: FunctionType.MANUAL};
    case FieldNameType.MOBILE:
      return {data: setDefaultInputFilter('شماره همراه'), type: FunctionType.MANUAL};
    case FieldNameType.ITEM_CODE:
      return {data: setDefaultInputFilter('کدینگ'), type: FunctionType.MANUAL};
    case FieldNameType.ROLE:
      return {data: setDefaultInputFilter('نقش'), type: FunctionType.MANUAL};
    case FieldNameType.NATIONAL_CODE:
      return {data: setDefaultInputFilter('کد ملی'), type: FunctionType.MANUAL};
    case FieldNameType.TITLE:
      return {data: setDefaultInputFilter('عنوان'), type: FunctionType.MANUAL};
    case FieldNameType.STATE:
      return {data: setDefaultSelectFilter('وضعیت', 'state', 'id', getState()), type: FunctionType.MANUAL};
    case FieldNameType.BRAND_ID:
      return {
        data: setDefaultSelectApiFilter('نام سازمان/فروشگاه', 'Brand/GetBrands', 'title', 'pkId'),
        type: FunctionType.API
      };
    case FieldNameType.SHOP_ID:
      return {
        data: setDefaultSelectApiFilter('نام شعبه', 'Brand/GetShops', 'name', 'pkId'),
        type: FunctionType.API
      };
    case FieldNameType.TYPE_ID:
      return {
        data: setDefaultSelectApiFilter('نوع محصول', 'Product/GetProductTypes', 'title', 'pkId'),
        type: FunctionType.API
      };
    case FieldNameType.TEMP_ID:
      return {
        data: setDefaultSelectApiFilter('تمپلیت', 'Template/GetTemplates', 'name', 'pkId'),
        type: FunctionType.API
      };
    default:
      return {data: setDefaultInputFilter('نام'), type: FunctionType.MANUAL};
    }
    
  };
  
  const params: IParam = selectFunction(fieldName);
  const getData = (params: any) => {
    return apiService.post(params.url, {
      ...params.data,
      page: 1,
      perPage: 1000
    });
  };
  
  const {mutate: callApi} = useMutation(getData);
  
  const setProps = () => {
    if (params.type === FunctionType.API) {
      if (params.data.url != null && Object.keys(dataParams).length > 0) {
        const paramsApi = {
          url: params.data.url,
          data: dataParams
        };
        callApi({...paramsApi}, {
          onSuccess ({data}) {
            if (data?.data) {
              const item = {...data?.data.data[0]};
              item[params.data.label as string] = 'همه';
              item[params.data.value as string] = -1
              data?.data.data.push(item)
              setResponse({...params.data, data: data.data.data});
            }
          }
        });
      } else {
        setResponse({...params.data});
      }
    } else if (params.type === FunctionType.MANUAL) {
      setResponse({...params.data});
    }
  };
  useEffect(() => {
    setProps();
  }, [pageName]);
  
  return response;
};

export default useFilterData;