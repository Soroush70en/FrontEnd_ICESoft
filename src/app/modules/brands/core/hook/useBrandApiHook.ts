import {useContext, useEffect, useState} from 'react';
import {IBrand, IBrandPayload} from '@/app/modules/brands/core/model/brand.ts';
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
  const [openFilterBox, setOpenFilterBox] = useState<boolean>(false);
  const [openDialog, setOpenDialog] = useState<boolean>(false);
  const [deleteDialog, setDeleteDialog] = useState<boolean>(false);
  const [uploadDialog, setUploadDialog] = useState<boolean>(false);
  const [mode, setMode] = useState<'Insert' | 'Update'>('Insert');
  const [selectedItem, setSelectedItem] = useState<IBrand>(initBrand);
  const [paginationModel, setPaginationModel] = useState<IPagination>({
    page: 1,
    perPage: 10,
    total: 0
  });
  const [file, setFile] = useState<File | null>(null);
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
    console.log(item.state, 'state')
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
  
  const showUploadFileDialog = () => {
    setUploadDialog(true)
  }
  const deleteItem = () => {
    if (selectedItem?.pkId) {
      deleteBrand(selectedItem.pkId, {
        onSuccess: () => {
          toast.success(`  سازمان/فروشگاه${selectedItem.title}با موفقیت حذف شد  `);
          setDeleteDialog(false);
          getBrands();
        }
      });
    }
  };
  
  const changeFile = () => {
    if (file)
      uploadExcel(file, {
        onSuccess: (res) => {
          console.log(res);
          setUploadDialog(false)
        }
      });
  };
  
  const dataFilter = DataFilterFile.find(item => item.page === 'brand');
  
  // ------------------------- useEffects --------------------------------
  useEffect(() => {
    getBrands();
  }, [paginationModel.page]);
  
  return {
    openFilterBox,
    openDialog,
    deleteDialog,
    uploadDialog,
    mode,
    pageCount,
    brands,
    file,
    payload,
    setPayload,
    setOpenFilterBox,
    dataFilter,
    paginationModel,
    setPaginationModel,
    setOpenDialog,
    setUploadDialog,
    selectedItem,
    setDeleteDialog,
    setFile,
    deleteItem,
    showDialogDelete,
    showUploadFileDialog,
    onSubmit,
    getBrands,
    updateBrand,
    addBrand,
    changeFile
  };
};

export default useBrandApiHook;