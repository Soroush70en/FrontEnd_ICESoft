import {useContext, useEffect, useState} from 'react';
import {IProductOption} from '@/app/modules/product/core/model/productOption.ts';
import {IPagination} from '@/core/models';
import {LoadingContext} from '@/core/context/Loading.tsx';
import {useMutation} from '@tanstack/react-query';
import {apis} from '@/app/modules/product/core/service';
import {toast} from 'react-toastify';
import {initProductOption} from '@/app/modules/product/core/content/productOption.ts';

type PageName = 'productType' | 'productBrand'
const useProductOptionApiHook = (pageName: PageName) => {
  // ------------------------- variables --------------------------------
  const {setLoading} = useContext(LoadingContext);
  const [openDialog, setOpenDialog] = useState<boolean>(false);
  const [deleteDialog, setDeleteDialog] = useState<boolean>(false);
  const [mode, setMode] = useState<'Insert' | 'Update'>('Insert');
  const [selectedItem, setSelectedItem] = useState<IProductOption>(initProductOption);
  const [paginationModel, setPaginationModel] = useState<IPagination>({
    page: 0,
    perPage: 10,
    total: 0
  });
  const [pageCount, setPageCount] = useState<number>(1);
  const [productsOption, setProductsOption] = useState<IProductOption[] | []>([]);
  // ------------------------- mutation --------------------------------
  const {mutate: getProductOption} = useMutation(pageName === 'productBrand' ? apis.productBrand.get : apis.productType.get);
  const {mutate: deleteOption} = useMutation(pageName === 'productType' ? apis.productBrand.delete : apis.productBrand.delete);
  
  // ------------------------- methods --------------------------------
  const getProductsOption = () => {
    setLoading(true);
    const payload = {
      title: null,
      state: true,
      page: paginationModel.page,
      perPage: paginationModel.perPage
    };
    getProductOption({...payload}, {
      onSuccess: (response) => {
        setProductsOption(response.data?.data?.data);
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
  const addProductOption = () => {
    setMode('Insert');
    setOpenDialog(true);
  };
  
  const updateProductOption = (item: IProductOption) => {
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
    getProductsOption();
  };
  
  const showDialogDelete = (item: IProductOption) => {
    setDeleteDialog(true);
    setSelectedItem(item);
  };
  const deleteItem = () => {
    if (selectedItem?.pkId) {
      deleteOption(selectedItem.pkId, {
        onSuccess: () => {
          toast.success(`  برند${selectedItem.title}با موفقیت حذف شد  `);
          setDeleteDialog(false);
          getProductsOption();
        }
      });
    }
  };
  // ------------------------- useEffects --------------------------------
  useEffect(() => {
    getProductsOption();
  }, [paginationModel.page]);
  
  return {
    openDialog,
    deleteDialog,
    mode,
    pageCount,
    productsOption,
    paginationModel,
    setPaginationModel,
    setOpenDialog,
    selectedItem,
    setDeleteDialog,
    deleteItem,
    showDialogDelete,
    onSubmit,
    updateProductOption,
    addProductOption
  };
};

export default useProductOptionApiHook;