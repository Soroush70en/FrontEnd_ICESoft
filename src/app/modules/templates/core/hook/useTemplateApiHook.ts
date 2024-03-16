import {useContext, useEffect, useState} from 'react';
import {IPagination} from '@/core/models';
import {LoadingContext} from '@/core/context/Loading.tsx';
import {useMutation} from '@tanstack/react-query';
import {apis} from '@/app/modules/templates/core/service';
import DataFilterFile from '@/core/content/filterData.json';
import {initTemplatePayload} from '@/app/modules/templates/core/content';
import {ITemplate, ITemplatePayload} from '@/app/modules/templates/core/model';

const useTemplateApiHook = () => {
  // ------------------------- variables --------------------------------
  const {setLoading} = useContext(LoadingContext);
  const [openFilterBox, setOpenFilterBox] = useState<boolean>(false);
  const [openDialogImage, setOpenDialogImage] = useState<boolean>(false);
  const [image, setImage] = useState<string>('');
  const [paginationModel, setPaginationModel] = useState<IPagination>({
    page: 1,
    perPage: 10,
    total: 0
  });
  const [pageCount, setPageCount] = useState<number>(1);
  const [templates, setTemplates] = useState<ITemplate[] | []>([]);
  const [payload, setPayload] = useState<ITemplatePayload>({
    ...initTemplatePayload,
    page: paginationModel.page,
    perPage: paginationModel.perPage
  });
  // ------------------------- apisMethods --------------------------------
  const {mutate: getTemplates} = useMutation(apis.template.get);
  
  // ------------------------- methods --------------------------------
  const getTemplatesApi = () => {
    setLoading(true);
    getTemplates({...payload}, {
      onSuccess: (response) => {
        setTemplates(response.data?.data?.data);
        setPageCount(Math.ceil(response.data?.data?.paginate?.total / paginationModel.perPage));
        setPaginationModel({
          page: response.data?.data?.paginate?.page,
          perPage: response.data?.data?.paginate?.perPage,
          total: response.data?.data?.paginate?.total
        });
        setLoading(false);
      }
    });
  };
  
  const showDialog = (image: string) => {
    setImage(image)
    setOpenDialogImage(true);
  }
  
  const dataFilter = DataFilterFile.find(item => item.page === 'template');
  
  // ------------------------- useEffects --------------------------------
  useEffect(() => {
    getTemplatesApi();
  }, [paginationModel.page]);
  
  return {
    openFilterBox,
    openDialogImage,
    image,
    pageCount,
    templates,
    payload,
    setPayload,
    setOpenDialogImage,
    setOpenFilterBox,
    dataFilter,
    paginationModel,
    setPaginationModel,
    showDialog,
    getTemplatesApi
  };
};

export default useTemplateApiHook;