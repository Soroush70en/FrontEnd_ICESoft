import {ChangeEvent, useContext, useEffect, useState} from 'react';
import {IBrandPayload, IBrand} from '@/app/modules/brands/core/model/brand.ts';
import {IPagination} from '@/core/models';
import {LoadingContext} from '@/core/context/Loading.tsx';
import {useMutation} from '@tanstack/react-query';
import {apis} from '@/app/modules/brands/core/service';
import {toast} from 'react-toastify';
import {initBrand, initBrandPayload} from '@/app/modules/brands/core/content/brand.ts';
import DataFilterFile from '@/core/content/filterData.json';

const useBrandApiHook = () => {
  // ------------------------- variables --------------------------------
  const {setLoading} = useContext(LoadingContext);
  const [openDialog, setOpenDialog] = useState<boolean>(false);
  const [deleteDialog, setDeleteDialog] = useState<boolean>(false);
  const [mode, setMode] = useState<'Insert' | 'Update'>('Insert');
  const [selectedItem, setSelectedItem] = useState<IBrand>(initBrand);
  const [paginationModel, setPaginationModel] = useState<IPagination>({
    page: 1,
    perPage: 10,
    total: 0
  });
  const [pageCount, setPageCount] = useState<number>(1);
  const [brands, setBrands] = useState<IBrand[] | []>([]);
  const [payload, setPayload] = useState<IBrandPayload>({
    ...initBrandPayload,
    page: paginationModel.page,
    perPage: paginationModel.perPage
  });
  // ------------------------- apisMethods --------------------------------
  const {mutate: getBrand} = useMutation(apis.brands.get);
  const {mutate: deleteBrand} = useMutation(apis.brands.delete);
  const {mutate: downloadExcel} = useMutation(apis.brands.downloadFileExcel);
  const {mutate: uploadExcel} = useMutation(apis.brands.uploadFileExcel);
  
  // ------------------------- methods --------------------------------
  const getBrands = () => {
    setLoading(true);
    getBrand({...payload}, {
      onSuccess: (response) => {
        setBrands(response.data?.data?.data);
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
  
  const updateBrand = (item: IBrand) => {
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
    getBrands();
  };
  
  const showDialogDelete = (item: IBrand) => {
    setDeleteDialog(true);
    setSelectedItem(item);
  };
  const deleteItem = () => {
    if (selectedItem?.pkId) {
      deleteBrand(selectedItem.pkId, {
        onSuccess: () => {
          toast.success(`  برند${selectedItem.title}با موفقیت حذف شد  `);
          setDeleteDialog(false);
          getBrands();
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
  
  const dataFilter = DataFilterFile.find(item => item.page === 'brand');
  
  // ------------------------- useEffects --------------------------------
  useEffect(() => {
    getBrands();
  }, [paginationModel.page]);
  
  return {
    openDialog,
    deleteDialog,
    mode,
    pageCount,
    brands,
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
    getBrands,
    updateBrand,
    addBrand,
    downloadExcelTemplate,
    changeFile
  };
};

export default useBrandApiHook;