import {ChangeEvent, Dispatch, SetStateAction, useContext, useEffect} from 'react';
import {IBrands} from '@/app/modules/brands/core/model';
import {IPagination} from '@/core/models';
import {LoadingContext} from '@/core/context/Loading.tsx';
import {useMutation} from '@tanstack/react-query';
import {apis} from '@/app/modules/shops/core/service';
import {toast} from 'react-toastify';

type Props = {
  setOpenDialog: Dispatch<SetStateAction<boolean>>,
  setDeleteDialog: Dispatch<SetStateAction<boolean>>,
  setMode: Dispatch<SetStateAction<'Insert' | 'Update'>>,
  selectedItem: Omit<IBrands, 'createAt' | 'createdAt'>,
  setSelectedItem: Dispatch<SetStateAction<Omit<IBrands, 'createAt' | 'createdAt'>>>,
  paginationModel: IPagination,
  setPaginationModel: Dispatch<SetStateAction<IPagination>>,
  setPageCount: Dispatch<SetStateAction<number>>,
  setRows: Dispatch<SetStateAction<IBrands[] | []>>,
}
const useApiHook = ({
  setOpenDialog,
  setDeleteDialog,
  setMode,
  selectedItem,
  setSelectedItem,
  paginationModel,
  setPaginationModel,
  setPageCount,
  setRows
}: Props) => {
  // ------------------------- variables --------------------------------
  const {setLoading} = useContext(LoadingContext);
  
  // ------------------------- mutation --------------------------------
  const {mutate: getShop} = useMutation(apis.shops.get);
  const {mutate: deleteShop} = useMutation(apis.shops.delete);
  const {mutate: downloadExcel} = useMutation(apis.shops.downloadFileExcel);
  const {mutate: uploadExcel} = useMutation(apis.shops.uploadFileExcel);
  
  // ------------------------- methods --------------------------------
  const getShops = () => {
    setLoading(true);
    const payload = {
      title: null,
      itemCode: null,
      state: true,
      page: paginationModel.page,
      perPage: paginationModel.perPage
    };
    getShop({...payload}, {
      onSuccess: (response) => {
        setRows(response.data?.data?.data);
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
  const addBrand = () => {
    setMode('Insert');
    setOpenDialog(true);
  };
  
  const updateBrand = (item: IBrands) => {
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
    getShops();
  };
  
  const showDialogDelete = (item: IBrands) => {
    setDeleteDialog(true);
    setSelectedItem(item);
  };
  const deleteItem = () => {
    if (selectedItem?.pkId) {
      deleteShop(selectedItem.pkId, {
        onSuccess: () => {
          toast.success(`  برند${selectedItem.title}با موفقیت حذف شد  `);
          setDeleteDialog(false);
          getShops();
        }
      });
    }
  };
  
  const downloadExcelTemplate = () => {
    downloadExcel();
  };
  
  const changeFile = (event: ChangeEvent<HTMLInputElement>) => {
    if (event.target.files) {
      uploadExcel(event.target.files[0], {
        onSuccess: (res) => {
          console.log(res);
        }
      });
    }
  };
  // ------------------------- useEffects --------------------------------
  useEffect(() => {
    getShops();
  }, [paginationModel.page]);
  
  return {deleteItem, showDialogDelete, onSubmit, updateBrand, addBrand, downloadExcelTemplate, changeFile};
};

export default useApiHook;