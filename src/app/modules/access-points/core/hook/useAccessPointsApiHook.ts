import {useContext, useEffect, useState} from 'react';
import {IPagination} from '@/core/models';
import {LoadingContext} from '@/core/context/Loading.tsx';
import {useMutation} from '@tanstack/react-query';
import {apis} from '@/app/modules/access-points/core/service';
import {toast} from 'react-toastify';
import {initAp, initApPayload} from '@/app/modules/access-points/core/content';
import {apis as apisShop} from '@/app/modules/brands/core/service';
import {IShops} from '@/app/modules/brands/core/model/shop.ts';
import {IAP, IApPayload} from '@/app/modules/access-points/core/model';
import DataFilterFile from '@/core/content/fieldPagesForFilter.json';

const useAccessPointsApiHook = () => {
  // ------------------------- variables --------------------------------
  const {setLoading} = useContext(LoadingContext);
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
  const [shops, setShops] = useState<IShops[] | []>([]);
  const [payload, setPayload] = useState<IApPayload>({
    ...initApPayload,
    page: paginationModel.page,
    perPage: paginationModel.perPage
  });
  // ------------------------- mutation --------------------------------
  const {mutate: getApsApi} = useMutation(apis.ap.get);
  const {mutate: deleteAp} = useMutation(apis.ap.delete);
  const {mutate: getShop} = useMutation(apisShop.shops.get);
  // ------------------------- methods --------------------------------
  const getAps = () => {
    setLoading(true);
    getApsApi({...payload}, {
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
  const getShops = () => {
    setLoading(true);
    const payload = {
      name: null,
      brandId: null,
      itemCode: null,
      state: true,
      page: paginationModel.page,
      perPage: paginationModel.perPage
    };
    getShop({...payload}, {
      onSuccess: (response) => {
        setShops(response.data?.data?.data);
        setLoading(false);
      }
    });
  };
  const addAp = () => {
    setMode('Insert');
    setOpenDialog(true);
  };
  
  const updateAp = (item: IAP) => {
    setMode('Update');
    setSelectedItem(item);
    setOpenDialog(true);
  };
  
  const onSubmit = () => {
    setOpenDialog(false);
    getAps();
  };
  
  const showDialogDelete = (item: IAP) => {
    setDeleteDialog(true);
    setSelectedItem(item);
  };
  const deleteItem = () => {
    if (selectedItem?.pkId) {
      deleteAp(selectedItem.pkId, {
        onSuccess: () => {
          toast.success(`  برند${selectedItem.name}با موفقیت حذف شد  `);
          setDeleteDialog(false);
          getAps();
        }
      });
    }
  };
  const filteredDataPage = DataFilterFile.find(item => item.page === 'AP');
  // ------------------------- useEffects --------------------------------
  useEffect(() => {
    getAps();
    getShops();
  }, [paginationModel.page]);
  
  return {
    openDialog,
    deleteDialog,
    mode,
    pageCount,
    aps,
    shops,
    payload,
    setPayload,
    filteredDataPage,
    paginationModel,
    setPaginationModel,
    setOpenDialog,
    selectedItem,
    setDeleteDialog,
    deleteItem,
    showDialogDelete,
    onSubmit,
    getAps,
    updateAp,
    addAp
  };
};

export default useAccessPointsApiHook;