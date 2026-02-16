import {ChangeEvent, useContext, useEffect, useState} from 'react';
import {IBrand} from '@/app/modules/brands/core/model/brand.ts';
import {IPagination} from '@/core/models';
import {LoadingContext} from '@/core/context/Loading.tsx';
import {useMutation} from '@tanstack/react-query';
import {apis as apisShop, apis as apisBrand} from '@/app/modules/brands/core/service';
import {toast} from 'react-toastify';
import {IShop, IShopPayload} from '@/app/modules/brands/core/model/shop.ts';
import {initShop, initShopPayload} from '@/app/modules/brands/core/content/shop.ts';
import DataFilterFile from '@/core/content/filterData.json';
import {initBrand} from '@/app/modules/brands/core/content/brand.ts';

const useShopApiHook = () => {
  // ------------------------- variables --------------------------------
  const {setLoading} = useContext(LoadingContext);
  const [openFilterBox, setOpenFilterBox] = useState<boolean>(false);
  const [brands, setBrands] = useState<IBrand[] | []>([]);
  const [openDialog, setOpenDialog] = useState<boolean>(false);
  const [deleteDialog, setDeleteDialog] = useState<boolean>(false);
  const [mode, setMode] = useState<'Insert' | 'Update'>('Insert');
  const [selectedItem, setSelectedItem] = useState<IShop>(initShop);
  const [paginationModel, setPaginationModel] = useState<IPagination>({
    page: 1,
    perPage: 10,
    total: 0
  });
  const [pageCount, setPageCount] = useState<number>(1);
  const [shops, setShops] = useState<IShop[] | []>([]);
  const [payload, setPayload] = useState<IShopPayload>({
    ...initShopPayload,
    page: paginationModel.page,
    perPage: paginationModel.perPage
  });
  
  // ------------------------- apisMethods --------------------------------
  const {mutate: getShop} = useMutation(apisShop.shops.get);
  const {mutate: deleteShop} = useMutation(apisShop.shops.delete);
  const {mutate: downloadExcel} = useMutation(apisShop.shops.downloadFileExcel);
  const {mutate: uploadExcel} = useMutation(apisShop.shops.uploadFileExcel);
  const {mutate: getBrand} = useMutation(apisBrand.brands.get);
  // ------------------------- methods --------------------------------
  const getShops = () => {
    setLoading(true);
    getShop({...payload}, {
      onSuccess: (response) => {
        setShops(response.data?.data?.data);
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
  
  const getBrands = () => {
    setLoading(true);
    const payload = {
      ...initBrand,
      page: 1,
      perPage: 1000
    };
    getBrand({...payload}, {
      onSuccess: (response) => {
        setBrands(response.data?.data?.data);
        setLoading(false);
      }
    });
  };
  const addShop = () => {
    setMode('Insert');
    setSelectedItem({...initShop, fk_Brand: brands[0].pkId});
    setTimeout(() => {
      setOpenDialog(true);
    }, 500);
  };
  
  const updateShop = (item: IShop) => {
    setMode('Update');
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const {createAt, createdAt, ...otherItem} = {...item}
    setSelectedItem({...otherItem});
    setTimeout(() => {
      setOpenDialog(true);
    }, 500);
  };
  
  const onSubmit = () => {
    setOpenDialog(false);
    getShops();
  };
  
  const showDialogDelete = (item: IShop) => {
    setDeleteDialog(true);
    setSelectedItem(item);
  };
  const deleteItem = () => {
    if (selectedItem?.pkId) {
      deleteShop(selectedItem.pkId, {
        onSuccess: () => {
          toast.success(`  سازمان/فروشگاه${selectedItem.name}با موفقیت حذف شد  `);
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
  
  const dataFilter = DataFilterFile.find(item => item.page === 'shop');
  // ------------------------- useEffects --------------------------------
  useEffect(() => {
    getShops();
    getBrands();
  }, [paginationModel.page]);
  
  return {
    openFilterBox,
    shops,
    pageCount,
    paginationModel,
    setPaginationModel,
    openDialog,
    setOpenDialog,
    mode,
    payload,
    setOpenFilterBox,
    setPayload,
    selectedItem,
    setDeleteDialog,
    deleteDialog,
    brands,
    dataFilter,
    deleteItem,
    showDialogDelete,
    onSubmit,
    getShops,
    updateShop,
    addShop,
    downloadExcelTemplate,
    changeFile
  };
};

export default useShopApiHook;