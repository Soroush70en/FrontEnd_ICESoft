import {useContext, useEffect, useState} from 'react';
import {IProductOption, IProductOptionPayload} from '@/app/modules/products/core/model/productOption.ts';
import {IPagination} from '@/core/models';
import {LoadingContext} from '@/core/context/Loading.tsx';
import {useMutation} from '@tanstack/react-query';
import {apis} from '@/app/modules/products/core/service';
import {toast} from 'react-toastify';
import {initProductOption, initProductOptionPayload} from '@/app/modules/products/core/content/productOption.ts';
import DataFilterFile from '@/core/content/filterData.json';

type PageName = 'productType' | 'productBrand'
const useProductOptionApiHook = (pageName: PageName) => {
  // ------------------------- variables --------------------------------
  const {setLoading} = useContext(LoadingContext);
  const [openFilterBox, setOpenFilterBox] = useState<boolean>(false);
  const [openDialog, setOpenDialog] = useState<boolean>(false);
  const [deleteDialog, setDeleteDialog] = useState<boolean>(false);
  const [mode, setMode] = useState<'Insert' | 'Update'>('Insert');
  const [selectedItem, setSelectedItem] = useState<IProductOption>(initProductOption);
  const [paginationModel, setPaginationModel] = useState<IPagination>({
    page: 1,
    perPage: 10,
    total: 0
  });
  const [pageCount, setPageCount] = useState<number>(1);
  const [productsOption, setProductsOption] = useState<IProductOption[] | []>([]);
  const [payload, setPayload] = useState<IProductOptionPayload>({
    ...initProductOptionPayload,
    page: paginationModel.page,
    perPage: paginationModel.perPage
  });
  
  // ------------------------- apisMethods --------------------------------
  const {mutate: getProductOption} = useMutation(pageName === 'productBrand' ? apis.productBrand.get : apis.productType.get);
  const {mutate: deleteOption} = useMutation(pageName === 'productType' ? apis.productType.delete : apis.productBrand.delete);
  
  // ------------------------- methods --------------------------------
  const getProductsOption = () => {
    setLoading(true);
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
    setTimeout(() => {
      setOpenDialog(true);
    }, 500);
  };
  
  const onSubmit = () => {
    setOpenDialog(false);
    getProductsOption();
  };
  
  const showDialogDelete = (item: IProductOption) => {
    console.log(item, 'item')
    setDeleteDialog(true);
    setSelectedItem(item);
  };
  const deleteItem = () => {
    if (selectedItem?.pkId) {
      deleteOption(selectedItem.pkId, {
        onSuccess: () => {
          toast.success(`  سازمان/فروشگاه${selectedItem.title}با موفقیت حذف شد  `);
          setDeleteDialog(false);
          getProductsOption();
        }
      });
    }
  };
  
  const dataFilter = DataFilterFile.find(item => item.page === 'productType');
  // ------------------------- useEffects --------------------------------
  useEffect(() => {
    getProductsOption();
  }, [paginationModel.page]);
  
  return {
    openFilterBox,
    openDialog,
    deleteDialog,
    mode,
    pageCount,
    productsOption,
    payload,
    setPayload,
    dataFilter,
    paginationModel,
    setOpenFilterBox,
    setPaginationModel,
    setOpenDialog,
    selectedItem,
    setDeleteDialog,
    deleteItem,
    showDialogDelete,
    onSubmit,
    getProductsOption,
    updateProductOption,
    addProductOption
  };
};

export default useProductOptionApiHook;