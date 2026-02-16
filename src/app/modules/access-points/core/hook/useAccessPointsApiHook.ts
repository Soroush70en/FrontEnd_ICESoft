import {useContext, useEffect, useState} from 'react';
import {IPagination} from '@/core/models';
import {LoadingContext} from '@/core/context/Loading.tsx';
import {useMutation} from '@tanstack/react-query';
import {apis} from '@/app/modules/access-points/core/service';
import {toast} from 'react-toastify';
import {initAp, initApPayload} from '@/app/modules/access-points/core/content';
import {apis as apisShop} from '@/app/modules/brands/core/service';
import {IShop} from '@/app/modules/brands/core/model/shop.ts';
import {IAP, IApPayload} from '@/app/modules/access-points/core/model';
import DataFilterFile from '@/core/content/filterData.json';
import {initShopPayload} from '@/app/modules/brands/core/content/shop.ts';

const useAccessPointsApiHook = () => {
  // ------------------------- variables --------------------------------
  const {setLoading} = useContext(LoadingContext);
  const [openFilterBox, setOpenFilterBox] = useState<boolean>(false);
  const [openDialog, setOpenDialog] = useState<boolean>(false);
  const [deleteDialog, setDeleteDialog] = useState<boolean>(false);
  const [mode, setMode] = useState<'Insert' | 'Update'>('Insert');
  const [selectedItem, setSelectedItem] = useState<IAP>(initAp);
  const [paginationModel, setPaginationModel] = useState<IPagination>({
    page: 1,
    perPage: 10,
    total: 0
  });
  const [pageCount, setPageCount] = useState<number>(1);
  const [aps, setAps] = useState<IAP[] | []>([]);
  const [shops, setShops] = useState<IShop[] | []>([]);
  const [payload, setPayload] = useState<IApPayload>({
    ...initApPayload,
    page: paginationModel.page,
    perPage: paginationModel.perPage
  });
  // ------------------------- apisMethods --------------------------------
  const {mutate: getAps} = useMutation(apis.ap.get);
  const {mutate: deleteAp} = useMutation(apis.ap.delete);
  const {mutate: getShops} = useMutation(apisShop.shops.get);
  // ------------------------- methods --------------------------------
  const getApsApi = () => {
    setLoading(true);
    getAps({...payload}, {
      onSuccess: (response) => {
        setAps(response.data?.data?.data);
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
  const getShopsApi = () => {
    setLoading(true);
    const payload = {
      ...initShopPayload,
      page: paginationModel.page,
      perPage: paginationModel.perPage
    };
    getShops({...payload}, {
      onSuccess: (response) => {
        setShops(response.data?.data?.data);
        setLoading(false);
      }
    });
  };
  const addAp = () => {
    setMode('Insert');
    setSelectedItem({...initAp, fk_Shop: shops[0].pkId});
    setTimeout(() => {
      setOpenDialog(true);
    }, 500);
  };
  
  const updateAp = (item: IAP) => {
    setMode('Update');
    setSelectedItem({...item});
    setTimeout(() => {
      setOpenDialog(true);
    }, 500);
  };
  
  const onSubmit = () => {
    setOpenDialog(false);
    getApsApi();
  };
  
  const showDialogDelete = (item: IAP) => {
    setDeleteDialog(true);
    setSelectedItem(item);
  };
  const deleteItem = () => {
    if (selectedItem?.pkId) {
      deleteAp(selectedItem.pkId, {
        onSuccess: () => {
          toast.success(`  سازمان/فروشگاه${selectedItem.name}با موفقیت حذف شد  `);
          setDeleteDialog(false);
          getApsApi();
        }
      });
    }
  };
  const dataFilter = DataFilterFile.find(item => item.page === 'AP');
  // ------------------------- useEffects --------------------------------
  useEffect(() => {
    getShopsApi();
    getApsApi();
  }, [paginationModel.page]);
  
  return {
    openFilterBox,
    openDialog,
    deleteDialog,
    mode,
    pageCount,
    aps,
    shops,
    payload,
    setPayload,
    setOpenFilterBox,
    dataFilter,
    paginationModel,
    setPaginationModel,
    setOpenDialog,
    selectedItem,
    setDeleteDialog,
    deleteItem,
    showDialogDelete,
    onSubmit,
    getApsApi,
    updateAp,
    addAp
  };
};

export default useAccessPointsApiHook;