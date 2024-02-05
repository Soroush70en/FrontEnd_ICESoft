import {useContext, useEffect, useState} from 'react';
import {IPagination} from '@/core/models';
import {LoadingContext} from '@/core/context/Loading.tsx';
import {useMutation} from '@tanstack/react-query';
import {apis} from '@/app/modules/e-papers/core/service';
import {toast} from 'react-toastify';
import {initEPaper, initEPaperPayload} from '@/app/modules/e-papers/core/content';
import DataFilterFile from '@/core/content/filterData.json';
import {IEPaper, IEPaperPayload} from '@/app/modules/e-papers/core/model';

const useEPaperApiHook = () => {
  // ------------------------- variables --------------------------------
  const {setLoading} = useContext(LoadingContext);
  const [openDialog, setOpenDialog] = useState<boolean>(false);
  const [deleteDialog, setDeleteDialog] = useState<boolean>(false);
  const [mode, setMode] = useState<'Insert' | 'Update'>('Insert');
  const [selectedItem, setSelectedItem] = useState<IEPaper>(initEPaper);
  const [paginationModel, setPaginationModel] = useState<IPagination>({
    page: 1,
    perPage: 10,
    total: 0
  });
  const [pageCount, setPageCount] = useState<number>(1);
  const [ePapers, setEPapers] = useState<IEPaper[] | []>([]);
  const [payload, setPayload] = useState<IEPaperPayload>({
    ...initEPaperPayload,
    page: paginationModel.page,
    perPage: paginationModel.perPage
  });
  // ------------------------- mutation --------------------------------
  const {mutate: getEPaper} = useMutation(apis.ePapers.get);
  const {mutate: deleteEPaper} = useMutation(apis.ePapers.delete);
  
  // ------------------------- methods --------------------------------
  const getEPapers = () => {
    setLoading(true);
    getEPaper({...payload}, {
      onSuccess: (response) => {
        setEPapers(response.data?.data?.data);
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
  const addEPaper = () => {
    setMode('Insert');
    setOpenDialog(true);
  };
  
  const updateBrand = (item: IEPaper) => {
    setMode('Update');
    setSelectedItem({
      pkId: item.pkId,
      title: item.title,
      description: item.description,
      state: item.state
    });
    setOpenDialog(true);
  };
  
  const onSubmit = () => {
    setOpenDialog(false);
    getEPapers();
  };
  
  const showDialogDelete = (item: IEPaper) => {
    setDeleteDialog(true);
    setSelectedItem(item);
  };
  const deleteItem = () => {
    if (selectedItem?.pkId) {
      deleteEPaper(selectedItem.pkId, {
        onSuccess: () => {
          toast.success(`  برند${selectedItem.title}با موفقیت حذف شد  `);
          setDeleteDialog(false);
          getEPapers();
        }
      });
    }
  };
  
  const dataFilter = DataFilterFile.find(item => item.page === 'brand');
  
  // ------------------------- useEffects --------------------------------
  useEffect(() => {
    getEPapers();
  }, [paginationModel.page]);
  
  return {
    openDialog,
    deleteDialog,
    mode,
    pageCount,
    ePapers,
    payload,
    setPayload,
    dataFilter,
    paginationModel,
    setPaginationModel,
    setOpenDialog,
    selectedItem,
    setDeleteDialog,
    deleteItem,
    showDialogDelete,
    onSubmit,
    getEPapers,
    updateBrand,
    addEPaper
  };
};

export default useEPaperApiHook;